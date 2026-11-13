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
