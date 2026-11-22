---
title: Transactional Outbox Pattern
icon: streamline/inbox-tray-2
order: 1
id: f58c4fdc-7e07-42f5-9455-8f03ba7624a5
---

**Transactional Outbox Pattern** is a pattern to reliably publish messages {{<color "emphasize2">}}as part of a database transaction{{</color>}}.

# How it Works

Instead of sending a message directly to a broker, the service writes the message into a special **{{<color "warning">}}outbox table{{</color>}}** {{<color "emphasize1">}}within the same database transaction as the business data{{</color>}}:

```sql
BEGIN TRANSACTION
  INSERT INTO orders (id, amount, ...) VALUES (...)
  INSERT INTO outbox (id, topic, payload) VALUES (..., 'orders', '{"orderId": ...}')
COMMIT
```

After the transaction commits, a separate **{{<color "warning">}}message relay{{</color>}}** (or {{<color "warning">}}outbox poller{{</color>}}) reads the `outbox` table and publishes each message to the real message broker. Once published successfully, the relay marks the outbox row as processed, or deletes it.

# Key Characteristics

- The outbox table is just {{<color "emphasize2">}}a regular database table{{</color>}}, so the write is {{<color "emphasize1">}}atomic{{</color>}} with the business data.
- The relay is an independent process; it can be {{<color "warning">}}a simple poller{{</color>}}, {{<color "warning">}}a thread{{</color>}} in the same service, or a **{{<color "warning">}}Change Data Capture{{</color>}}** (CDC) tool that tails the database log.
- Delivery is **{{<color "emphasize1">}}at‑least‑once{{</color>}}** (the relay may re‑send a message if it crashes before marking it as processed). Consumers must therefore be {{<color "emphasize1">}}idempotent{{</color>}}.

# Simplified Flow Diagram

```plain text
Service ──► [Business Data + Outbox Row]   (same DB transaction)
                           │
                    Outbox Table
                           │
               Poller/CDC reads rows
                           │
                Publishes to Message Broker
                           │
                Marks row as sent
```

# The Trade-Off

Outbox pattern adds {{<color "emphasize2">}}extra database load{{</color>}}. Every business transaction now includes an additional `INSERT`. A separate poller then continuously `SELECT`s unprocessed rows and `UPDATE`s/`DELETE`s them. That's 3 extra operations per message.

But it's usually acceptable:

1. The outbox table is {{<color "emphasize2">}}structurally simple{{</color>}} ({{<color "success">}}narrow rows{{</color>}}, {{<color "success">}}simple indexes{{</color>}} on status or message_id), so the {{<color "emphasize2">}}overhead is low{{</color>}}.
2. You can {{<color "emphasize2">}}batch the polling{{</color>}}. Instead of polling every 100ms for a single row, the relay grabs 1000 rows at once and publishes them in bulk. That's 1 `SELECT` per 1000 messages, not 1 per message.
3. {{<color "emphasize2">}}Change Data Capture{{</color>}} (CDC) eliminates polling entirely. Tools like {{<color "warning">}}Debezium{{</color>}} tail the database's own transaction log (WAL in PostgreSQL, binlog in MySQL). They don't query the table at all --- they read the log as it's written. This turns the outbox table from a {{<color "emphasize2">}}polling target{{</color>}} into a {{<color "emphasize2">}}streaming source{{</color>}} with near-zero additional database load.
4. You can separate the table to a different database. In some designs, the outbox table lives in the same database as business data for atomicity, but the polling or CDC reader can be pointed at a {{<color "emphasize2">}}read replica{{</color>}}. Writes still hit the primary, but reads don't.

At the end, the extra load is the price you pay for atomicity and reliability. For high-throughput systems, you might choose a different approach (like Kafka's idempotent producer and transactional writes), but then you're trading database simplicity for broker-side complexity. For the vast majority of systems, the reliability gain far outweighs the cost.

# Pitfalls & Anti-patterns

> Note:
>
> This section is based on Kafka configuration properties. But the idea applies everywhere.

## Setting `acks=0`

Outbox demands {{<color "emphasize1">}}at-least-once{{</color>}} delivery to make sure messages are {{<color "emphasize2">}}delivered{{</color>}} and {{<color "emphasize2">}}persisted{{</color>}} in the broker successfully. Setting `acks=0` sets delivery to {{<color "warning">}}at-most-once{{</color>}} --- the broker does not send any acknowledgement to the producer (fire‑and‑forget), which breaks the whole point of Outbox pattern.

So it must either be a higher number or `all` (broker will block until message is committed by all in-sync replicas).
