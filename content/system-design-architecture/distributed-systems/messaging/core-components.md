---
title: Core Components
icon: streamline/cog
order: 1
id: ba95d05c-641a-4d2f-b3c3-4520d6674ae2
---

# Event

An **event** is the smallest unit of data --- a record of something that {{<color "emphasize2">}}happened in the past{{</color>}}. It’s just a message with a special meaning: {{<color "emphasize1">}}it represents a fact, not a request{{</color>}}.

- **Structure:** often includes a key, value, timestamp, and headers.
- **Immutable:** once written, it’s never changed or deleted (only appended).
- **Example:** `{ "orderId": 123, "event": "OrderPlaced", "timestamp": ... }`

Events are what flow through an **{{<color "warning">}}Event‑Driven Architecture{{</color>}}**.

# Topic

A **topic** is a {{<color "emphasize1">}}logical{{</color>}} named channel to which events are published. It’s a way to group related events.

Think of it like a table in a database, but append‑only. Producers write events to a topic, consumers read from it.

A topic can be **{{<color "emphasize1">}}partitioned{{</color>}}** for scalability.

Example: `orders.placed`, `payments.completed`, `users.signup`.

# Partition

A **partition** is a {{<color "emphasize1">}}physical shard{{</color>}} of a topic. Instead of one giant, sequential log, a topic is split into multiple ordered, immutable sequences (partitions).

- Each partition is a totally ordered, independent log.
- Events inside a single partition are {{<color "emphasize2">}}strictly ordered{{</color>}} by their offset (position).
- Events with the {{<color "emphasize2">}}same key{{</color>}} (e.g., `key=user_id`) go to the {{<color "emphasize2">}}same partition{{</color>}}, guaranteeing order for that key.
- Partitions are the {{<color "emphasize2">}}unit of parallelism{{</color>}}: they let you spread reads and writes across many machines.

# Consumer Group

A **consumer group** is a set of consumers that cooperate to consume a topic. The group acts as {{<color "emphasize1">}}a single logical subscriber{{</color>}}.

Each partition of a topic is assigned to {{<color "emphasize2">}}exactly one consumer{{</color>}} within a group.

If you have 6 partitions and 3 consumers in the group, each consumer gets 2 partitions. If a consumer fails, its partitions are {{<color "emphasize2">}}reassigned{{</color>}} to the remaining ones.

This gives you **scalable consumption** without duplication --- each event is processed by {{<color "emphasize2">}}only one member{{</color>}} of the group, but the whole group reads the entire topic.

# How They Fit Together --- A Concrete Example

Imagine an `orders` topic with 4 partitions.

- All events about an order with key `order‑123` go to partition 2 (hash of key modulo 4). That guarantees the events of that order are in perfect sequence.
- The **{{<color "featured">}}Inventory{{</color>}}** service runs as a consumer group `inventory-group` with 2 instances.
    - Instance A gets partitions 0 and 1.
    - Instance B gets partitions 2 and 3.
    - They are **{{<color "warning">}}competing consumers{{</color>}}**: they’re cooperating to cover all partitions, but each event is processed exactly once by the group.
- Meanwhile, the **{{<color "featured">}}Notification{{</color>}}** service runs as a completely separate consumer group `notification-group` with 4 instances.
    - Each instance gets one partition, reading the same events as the `inventory-group`, but independently. This is **{{<color "warning">}}Pub/Sub{{</color>}}** {{<color "emphasize2">}}at the group level{{</color>}} (different groups get a full copy of the topic), while {{<color "emphasize2">}}inside each group you have{{</color>}} **{{<color "warning">}}competing consumers{{</color>}}**.

```
                   Topic: orders
               ┌───────┬───────┬───────┬───────┐
               │Part 0 │Part 1 │Part 2 │Part 3 │  <-- ordered event logs
               └───┬───┴───┬───┴───┬───┴───┬───┘
                   │       │       │       │
        Consumer Group: inventory-group (2 consumers)
               ┌───┴──┐ ┌──┴───┐   │       │
               │Cons.A│ │Cons.B│   │       │   <-- A reads 0,1; B reads 2,3
               └──────┘ └──────┘   │       │
                                   │       │
        Consumer Group: notification-group (4 consumers)
               ┌───┴──┐ ┌──┴───┐ ┌─┴─┐ ┌───┴─┐
               │ C1   │ │ C2   │ │C3 │ │ C4  │  <-- each reads 1 partition
               └──────┘ └──────┘ └───┘ └─────┘
```
