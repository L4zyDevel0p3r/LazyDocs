---
title: Event Streaming
order: 6
id: d348d9c2-0688-4b8c-bd80-62345bb335ec
---

**Event Streaming** is a {{<color "success">}}more powerful{{</color>}}, {{<color "success">}}durable{{</color>}}, and {{<color "success">}}scalable{{</color>}} form of messaging designed for {{<color "emphasize1">}}high‑volume{{</color>}}, {{<color "emphasize1">}}real‑time{{</color>}} event data. Instead of a temporary queue that deletes messages after consumption, an {{<color "warning">}}event streaming platform{{</color>}} stores events as an **{{<color "emphasize2">}}immutable, ordered log{{</color>}}** (like a commit log or a replayable tape).

It acts as a {{<color "emphasize2">}}durable{{</color>}}, {{<color "emphasize2">}}decoupled{{</color>}}, and {{<color "emphasize2">}}asynchronous{{</color>}} "{{<color "emphasize1">}}tell, don't ask{{</color>}}" system, where producers emit events to a broker (like Kafka) and consumers process them.

# Key characteristics

- **{{<color "warning">}}Replayable{{</color>}}**: Events are stored in an {{<color "emphasize2">}}append-only{{</color>}} log. Consumers can go back in time and re‑read events from any point.
- **{{<color "warning">}}Persistent{{</color>}}**: Events are kept for days, weeks, or forever.
- **{{<color "warning">}}Ordered{{</color>}}**: Events within a partition are {{<color "emphasize2">}}strictly ordered{{</color>}}.
- **{{<color "warning">}}Pub/Sub with history{{</color>}}**: You can have multiple independent consumer groups, each reading the entire stream (like Pub/Sub) or competing within a group (like a Queue).
- **{{<color "warning">}}Stream processing{{</color>}}**: You can {{<color "success">}}process{{</color>}}, {{<color "success">}}transform{{</color>}}, and {{<color "success">}}join streams{{</color>}} in real time.
- **{{<color "warning">}}Decoupled & Real-Time{{</color>}}**: Producers and consumers are independent; systems react to information instantly rather than in batches.
- **{{<color "warning">}}Types of Processing{{</color>}}**:
    - **{{<color "emphasize1">}}Simple Event Processing{{</color>}}**: Immediate reaction to a single event.
    - **{{<color "emphasize1">}}Event Stream Processing{{</color>}} (ESP)**: Transforming or analyzing data pipelines in motion.
    - **{{<color "emphasize1">}}Complex Event Processing{{</color>}} (CEP)**: Analyzing sequences of events to detect patterns.

Event streaming is essentially the "{{<color "emphasize1">}}digital nervous system{{</color>}}" of modern enterprises, allowing businesses to {{<color "emphasize2">}}respond to data in motion{{</color>}}, such as {{<color "info">}}tracking user interactions{{</color>}}, {{<color "info">}}IoT sensor data{{</color>}}, or {{<color "info">}}financial transactions{{</color>}}.

# Event Streaming Platform

**Event streaming platforms** are message brokers on steroids. They support both {{<color "emphasize2">}}Pub/Sub{{</color>}} and {{<color "emphasize2">}}Queue‑like{{</color>}} patterns ({{<color "warning">}}Share Groups{{</color>}} in Kafka), but they do it with the semantics of a {{<color "emphasize2">}}durable log{{</color>}}. This makes them ideal for {{<color "warning">}}EDA{{</color>}}, {{<color "warning">}}event sourcing{{</color>}}, {{<color "warning">}}data pipelines{{</color>}}, and any scenario where you need a “{{<color "emphasize1">}}source of truth{{</color>}}” for events.

The most famous example is **{{<color "info">}}Apache Kafka{{</color>}}**. Others include {{<color "info">}}Amazon Kinesis{{</color>}}, {{<color "info">}}Redpanda{{</color>}}, and {{<color "info">}}Apache Pulsar{{</color>}}.
