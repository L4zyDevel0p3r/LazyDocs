---
title: Transactional Inbox Pattern
icon: streamline/inbox-tray-1
order: 2
id: b69504ef-b38a-4f84-b02a-ee83d29683b8
---

**Transactional Inbox Pattern** is a reliability pattern to {{<color "emphasize2">}}safely consume incoming messages{{</color>}} while processing them {{<color "emphasize1">}}exactly once{{</color>}} (or with idempotency).

# How it Works

When a service receives a message from a broker, it doesn’t immediately process it. Instead, it records the message’s unique identifier (e.g., an `idempotency_key` provided by the sender) in an **{{<color "warning">}}inbox table{{</color>}}**. The processing of the message and the inbox insert happen **{{<color "emphasize1">}}in the same database transaction{{</color>}}**:

```sql
BEGIN TRANSACTION
  -- Check if we’ve seen this message before
  IF NOT EXISTS (SELECT 1 FROM inbox WHERE idempotency_key = @msgId)
  BEGIN
      INSERT INTO inbox (idempotency_key, received_at) VALUES (@msgId, NOW())
      -- Execute the actual business logic (e.g., update order status)
      UPDATE orders SET status = 'Paid' WHERE order_id = ...
  END
COMMIT
```

If the message is a duplicate (the broker re‑delivers it after a timeout, or the outbox relay sent it twice), the `IF NOT EXISTS` clause catches it and the whole transaction can simply do nothing (or {{<color "emphasize2">}}it can acknowledge the duplicate without re‑applying the side effects{{</color>}}).

Keep in mind that you must {{<color "emphasize1">}}acknowledge the message{{</color>}} **{{<color "emphasize1">}}after{{</color>}}** {{<color "emphasize1">}}processing it{{</color>}}. If your consumer acknowledges the message on consumption and processing fails before completing, the broker **{{<color "warning">}}won't re-deliver it{{</color>}}** and **{{<color "danger">}}you will lose the message{{</color>}}**.

# Key Characteristics

- The inbox table acts as a **{{<color "emphasize2">}}deduplication{{</color>}}** mechanism: it persists the fact that a specific message has already been processed.
- The business logic and the deduplication check are wrapped in {{<color "emphasize2">}}a single local transaction{{</color>}}, so {{<color "emphasize1">}}they succeed or fail together{{</color>}}.
- This turns {{<color "emphasize2">}}at‑least‑once delivery{{</color>}} into **{{<color "emphasize1">}}idempotent processing{{</color>}}**, giving you the practical equivalent of {{<color "emphasize2">}}exactly‑once semantics{{</color>}}.

# Simplified Flow Diagram

```plain text
Message from Broker
        │
        ▼
Service receives message
        │
        ▼
Begin DB Transaction
   ├─ Insert/check Inbox table (idempotency_key)
   └─ Execute business logic
Commit Transaction
        │
        ▼
Acknowledge message to broker
```

# The Trade-Off

Inbox pattern adds {{<color "emphasize2">}}extra database load{{</color>}}. Every incoming message requires a `SELECT` (to check for duplicates) and an `INSERT`. That's 2 extra operations per message, plus the actual business writes.

But it's usually acceptable. The inbox table is {{<color "emphasize2">}}structurally simple{{</color>}} ({{<color "success">}}narrow rows{{</color>}}, {{<color "success">}}simple indexes{{</color>}} on idempotency_key), so the {{<color "emphasize2">}}overhead is low{{</color>}}.

At the end, the extra load is the price you pay for atomicity and reliability. For high-throughput systems, you might choose a different approach (like Kafka's idempotent producer and transactional writes), but then you're trading database simplicity for broker-side complexity. For the vast majority of systems, the reliability gain far outweighs the cost.

# Pitfalls & Anti-patterns

> Note:
>
> This section is based on Kafka configuration properties. But the idea applies everywhere.

## Non-transactional side effects

The inbox guarantees {{<color "emphasize2">}}the DB effect commits exactly once{{</color>}}. Non-transactional effects like sending emails, HTTP calls or producing messages directly without using Outbox pattern run **{{<color "emphasize1">}}once per committed attempt{{</color>}}**. If the business logic raises _after_ the email goes out, the inbox row rolls back, the message redelivers, and the email {{<color "warning">}}goes out again{{</color>}}.

The fix is to use the {{<color "warning">}}Outbox pattern{{</color>}}. Instead of calling SMTP server directly, we can write the payload into outbox table, and then an **email service** consumes those messages and calls SMTP server itself.

## `enable.auto.commit=true`

As already mentioned above, you must {{<color "emphasize1">}}acknowledge the message only after processing it{{</color>}}. Enabling auto commit {{<color "accent">}}automatically{{</color>}} and {{<color "accent">}}periodically{{</color>}} {{<color "emphasize2">}}commits offsets in the background{{</color>}}, regardless of whether the DB transaction committed. A worker crash silently {{<color "danger">}}drops the message{{</color>}}, which breaks the whole point of Inbox pattern.

## Global-unique idempotency key

When multiple consumer groups listening to the same topic share the Inbox table (like living on the same service), a global-unique idempotency key puts the system in an unreliable state.

Different consumer groups must each process {{<color "emphasize1">}}every message{{</color>}}. If `group-A` processes idempotency_key X, a global unique constraint blocks `group-B` from creating its own row --- `group-B` {{<color "danger">}}misses the message{{</color>}}.

The fix is to pair `idempotency_key` and `consumer_group` for dedup identity, creating a {{<color "emphasize2">}}composite unique constraint{{</color>}}. A single group never processes the same key twice; different groups never interfere.

## Recording failure in the business transaction

```python
with transaction.atomic():
    try:
        # Business logic
        # ...
        # Record the message
        Inbox.objects.create(idempotency_key=..., status="SUCCESS")
    except:
        # Record failure / update existing record
        Inbox.objects.create(idempotency_key=..., attempt=1, status="FAILED")
```

If any exception happen in the transaction, it {{<color "emphasize1">}}rolls back everything{{</color>}} --- including the failure object. The fix is to record it in a {{<color "emphasize2">}}separate transaction{{</color>}}.

## AMQ filters

AMQ filters like Bloom Filter & Cuckoo Filter guarantee an item {{<color "emphasize2">}}is <em style="color: inherit">not</em> present{{</color>}} or it is {{<color "emphasize2">}}<em style="color: inherit">probably</em> present{{</color>}}, which allows {{<color "emphasize1">}}false positives{{</color>}}.

This false positive can silently {{<color "danger">}}drop a message{{</color>}} by saying a message has already been processed even though it hasn't.

So they're not reliable to use.

## Race condition

Although based on Kafka's architecture each partition is assigned to {{<color "emphasize2">}}only one consumer{{</color>}} within a group --- which means each message is consumed by {{<color "emphasize2">}}only one member{{</color>}} of a group, there's a scenario where race condition can happen: **{{<color "emphasize1">}}partition rebalance{{</color>}}**.

```python
with transaction.atomic():
    # SELECT message matching the composite unique constraint
    message = (
            Inbox.objects.select_for_update()
            .filter(idempotency_key=..., consumer_group=...)
            .first()
        )
    if message:  # Message already exists
        # Re-process or acknowledge & return
        ...
    else:  # Message doesn't exist
        # Execute business logic
        ...
        # INSERT Inbox object
        Inbox.objects.create(...)
```

The `SELECT` &rarr; decision &rarr; `INSERT` sequence has a race:

Two workers, same key, both miss the `SELECT` --- Kafka's one-consumer-per-partition assignment prevents this in {{<color "emphasize2">}}steady state{{</color>}}, but {{<color "emphasize2">}}ownership handover{{</color>}} is not synchronized with database transactions: during a rebalance the old owner's atomic unit can still be unwinding while the new owner is already past the `SELECT`. The {{<color "emphasize2">}}composite unique constraint{{</color>}} is the {{<color "emphasize1">}}real guard{{</color>}}: the losing `INSERT` raises `IntegrityError`.
