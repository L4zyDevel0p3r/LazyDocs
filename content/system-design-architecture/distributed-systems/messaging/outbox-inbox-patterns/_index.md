---
title: Outbox & Inbox Patterns
order: 5
id: a12c1a28-d807-468e-b99f-3e97fa6b057a
---

These are reliability patterns used when a service needs to {{<color "emphasize2">}}combine database writes and message communication{{</color>}} in a safe, {{<color "emphasize1">}}atomic{{</color>}} way.

# The Problem

Imagine a service that must:

1. Save some data to its database (e.g., a new order).
2. Notify other services by sending a message/event (e.g., `OrderPlaced`).

These are two separate systems. If you do them naively, you risk inconsistencies:

- **{{<color "warning">}}DB write succeeds, message send fails{{</color>}}** &rarr; other services never know about the order.
- **{{<color "warning">}}Message send succeeds, DB write fails{{</color>}}** &rarr; other services react to an order that doesn’t exist.
- **{{<color "warning">}}Crash right after one of the two steps{{</color>}}** &rarr; the system is left in a half‑finished state.

This is called the **{{<color "emphasize1">}}Dual Write Problem{{</color>}}**. You're writing to {{<color "emphasize2">}}two independent systems{{</color>}}, database and message broker, where {{<color "emphasize1">}}there is no atomic transaction across both{{</color>}}.

You want **{{<color "emphasize1">}}atomicity{{</color>}}**: {{<color "emphasize2">}}either both happen, or neither{{</color>}}. Since the database and the message broker can’t participate in the same distributed transaction (in most modern setups), you need another approach.

# The Solution

{{<icon "streamline/inbox-tray-2">}}{{<ref-uuid "f58c4fdc-7e07-42f5-9455-8f03ba7624a5" />}}

{{<icon "streamline/inbox-tray-1">}}{{<ref-uuid "b69504ef-b38a-4f84-b02a-ee83d29683b8" />}}

# When You’ll See Them Together

These two patterns are often paired in a {{<color "success">}}reliable event‑driven flow{{</color>}}:

- **Service A** uses the **{{<color "warning">}}Outbox{{</color>}}** to publish events reliably.
- **Service B** uses the **{{<color "warning">}}Inbox{{</color>}}** to consume those events idempotently, even if the message broker sends duplicates.

They {{<color "emphasize2">}}don’t depend on each other{{</color>}}; you can use an inbox without an outbox on the producer side (e.g., if the broker itself guarantees exactly‑once delivery, though such guarantees are rare and complex), or vice versa. But together they form a solid foundation for {{<color "emphasize2">}}resilient microservice communication without distributed transactions{{</color>}}.

# Conclusion

Both patterns rely on the same principle: **{{<color "emphasize1">}}use the database as the source of truth for what should be sent/handled{{</color>}}**, and make all side effects local and transactional.
