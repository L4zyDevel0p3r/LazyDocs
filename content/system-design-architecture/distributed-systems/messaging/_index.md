---
title: Messaging
icon: streamline/mail-send-envelope
order: 1
id: 4a4c310e-9718-4454-b44a-602282c72998
---

# The Foundation

**Messaging** is the broad concept of components {{<color "emphasize1">}}communicating by sending{{</color>}} **{{<color "emphasize1">}}messages{{</color>}}** (discrete packets of data) {{<color "emphasize2">}}instead of calling each other directly{{</color>}}. This is {{<color "emphasize1">}}asynchronous{{</color>}} --- the sender doesn’t wait for the receiver to respond right away.

Messaging **{{<color "emphasize1">}}decouples{{</color>}}** systems: producer and consumer don’t need to know about each other, they just need to agree on the message format and where to send/receive --- which allows systems to scale independently and handle failures gracefully.

Messages are safely stored in a **{{<color "emphasize1">}}broker{{</color>}}**, and the consumer can process it whenever it's ready. If it fails, the message waits. If it’s slow, nothing else stalls.

# Messaging Patterns

Within messaging, there are two fundamental patterns for how messages are distributed to consumers:

- **{{<color "emphasize1">}}Message Queue{{</color>}}** (Point-to-Point)
- **{{<color "emphasize1">}}Publish-Subscribe{{</color>}}** (Pub/Sub)

These are **patterns** --- abstract blueprints for communication. They need something to implement them.

# The Enabler

A **Message Broker** is the actual software (the “middleman”) that {{<color "emphasize2">}}receives messages{{</color>}} from producers, {{<color "emphasize2">}}stores them{{</color>}}, {{<color "emphasize2">}}routes them{{</color>}}, and {{<color "emphasize2">}}delivers them{{</color>}} to consumers.

It implements the **{{<color "emphasize1">}}Queue{{</color>}}** and/or **{{<color "emphasize1">}}Pub/Sub{{</color>}}** patterns, often with features like {{<color "warning">}}guaranteed delivery{{</color>}}, {{<color "warning">}}dead‑letter queues{{</color>}}, {{<color "warning">}}acknowledgments{{</color>}}, and {{<color "warning">}}transaction support{{</color>}}.

Some examples are:

- **{{<color "info">}}RabbitMQ{{</color>}}**
- **{{<color "info">}}Apache Kafka{{</color>}}** (event streaming platform)
- **{{<color "info">}}ActiveMQ{{</color>}}**
- **{{<color "info">}}Amazon SQS{{</color>}}** (queue-only)
- **{{<color "info">}}Redis{{</color>}}** (can be used as a lightweight broker)

So:

**Messaging** is the idea &rarr; **Queue/Pub‑Sub** are the patterns &rarr; a **Broker** is the server that makes them work.

# The Specialized Evolution

{{<ref-uuid "d348d9c2-0688-4b8c-bd80-62345bb335ec" />}}

# Dive Deeper

To learn deeper about messaging, explore the [Enterprise Integration Patterns](https://www.enterpriseintegrationpatterns.com/patterns/messaging/) catalog for a complete reference on message channels, construction, and routing.
