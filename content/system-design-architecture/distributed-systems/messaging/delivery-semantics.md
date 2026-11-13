---
title: Delivery Semantics
icon: streamline/send-email
order: 3
id: 04f30fb3-e702-4be4-9356-db8994a3b3ba
---

Think of a message travelling from a **producer** to a **consumer** through a message broker. The {{<color "emphasize1">}}guarantees (or lack of them) about delivery{{</color>}} are called **delivery semantics**.

# At-most-once Delivery

The message is delivered **{{<color "emphasize1">}}zero or one time{{</color>}}**. It {{<color "warning">}}may be lost{{</color>}}, but it {{<color "emphasize2">}}will never be duplicated{{</color>}}.

- The broker does **not** wait for an acknowledgement from the consumer. It sends the message and {{<color "emphasize2">}}immediately forgets about it{{</color>}} (fire and forget).
- If the consumer crashes or the network fails, {{<color "danger">}}the message is gone forever{{</color>}}.
- Trade-off: safe against duplicates, but you might lose data.

# At-least-once Delivery

The message is delivered **{{<color "emphasize1">}}one or more times{{</color>}}**. It {{<color "emphasize2">}}will never be lost{{</color>}}, but {{<color "warning">}}duplicates can happen{{</color>}}.

- The broker waits for an acknowledgement from the consumer. If the ack doesn't arrive (due to a crash, timeout, network issue), the broker {{<color "emphasize2">}}re-delivers{{</color>}} the same message.
- The consumer may end up receiving the same message {{<color "emphasize2">}}multiple times{{</color>}}.
- Trade-off: safe against data loss, but you must handle duplicates.

# Exactly-once Delivery

The message is delivered **{{<color "emphasize1">}}exactly one time{{</color>}}**, {{<color "emphasize2">}}neither lost nor duplicated{{</color>}}. This is the ideal, but it's surprisingly hard to achieve in distributed systems because of the {{<color "emphasize1">}}Two Generals' Problem{{</color>}}: the producer, consumer and the broker can never be 100% certain about each other's state.

You'll see "exactly-once" implemented in two flavours:

- **{{<color "accent">}}True exactly-once delivery at the broker level{{</color>}}**: The broker uses complex protocols (idempotent producers, transactional writes, de-duplication) to guarantee each message is persisted exactly once, and each consumer receives exactly one copy. Example: Kafka's exactly-once semantics (requires idempotent producer, transactional API, and consumer read-committed isolation). This is powerful but {{<color "emphasize2">}}limited in scope{{</color>}} and comes with {{<color "emphasize2">}}performance overhead{{</color>}}.
- **{{<color "accent">}}Effectively-once processing{{</color>}} (the more common pattern)**: The infrastructure delivers {{<color "emphasize1">}}at-least-once{{</color>}}, but the consumer uses **{{<color "emphasize1">}}idempotency{{</color>}}** to ignore duplicates, so the side effects happen exactly once. That's what the {{<color "warning">}}Inbox Pattern{{</color>}} does.

The vast majority of systems rely on the second approach: **at-least-once delivery + idempotent consumer = exactly-once effect**.

# Conclusion

In practice, almost all message brokers offer **at-least-once** as the default (acknowledgement mechanism). They can be configured for **at-most-once** (auto-ack on receive). **Exactly-once** at the broker level requires special features and adds complexity.

The **{{<color "warning">}}Outbox Pattern{{</color>}}** guarantees {{<color "emphasize2">}}at-least-once{{</color>}} publish: the relay may send the same message twice if it crashes before marking the outbox row as sent. The **{{<color "warning">}}Inbox Pattern{{</color>}}** adds {{<color "emphasize2">}}idempotency{{</color>}} at the consumer side: it remembers the message ID and skips duplicates, giving you {{<color "emphasize1">}}effectively-once processing{{</color>}} of side effects (like database updates).
