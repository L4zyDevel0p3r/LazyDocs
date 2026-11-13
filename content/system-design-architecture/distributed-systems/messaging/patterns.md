---
title: Patterns
order: 2
id: ea88729d-9fe8-43f4-b31c-9a6ac202d4f7
---

# Message Queue

A **one-to-one** ({{<color "emphasize1">}}Point-to-Point{{</color>}}) communication model where a message is placed on a FIFO ({{<color "emphasize1">}}First-In, First-Out{{</color>}}) queue and consumed by {{<color "emphasize2">}}a{{</color>}} **{{<color "emphasize2">}}single{{</color>}}** {{<color "emphasize2">}}receiver{{</color>}}. If multiple consumers listen to the same queue, the messages are {{<color "emphasize2">}}spread among them{{</color>}} ({{<color "emphasize1">}}competing consumers{{</color>}}).

According to **{{<color "warning">}}Queue-like semantics{{</color>}}**, in message queues a message is {{<color "emphasize1">}}deleted immediately{{</color>}} upon acknowledgment.

Best used for asynchronous heavy background jobs, order processing, and load-balancing heavy workloads ({{<color "warning">}}Queue-Based Load Leveling{{</color>}}).

```mermaid
%%{init: {'themeVariables': {'edgeLabelBackground': 'transparent'}}}%%

flowchart LR
    producer(Producer) -- fa:fa-envelope --> queue[Message Queue] -- fa:fa-envelope --> consumer(Consumer)

    style producer fill: #1971c2, stroke: #a5d8ff
    style queue fill: #1e1e1e, stroke: #d9d9d9
    style consumer fill: #e03131, stroke: #ffc9c9

    linkStyle 0,1 stroke-dasharray: 9,5,stroke-dashoffset: 900,animation: dash 25s linear infinite;
```

# Publish-Subscribe

A message (often called an event) is published to a **topic** or **exchange**, and **all** subscribers to that topic {{<color "emphasize1">}}receive a copy{{</color>}}. It’s {{<color "emphasize1">}}one-to-many{{</color>}}. This decouples event emitters from downstream listeners --- the publisher doesn’t know who (or how many) subscribers exist.

```mermaid
%%{init: {'themeVariables': {'edgeLabelBackground': 'transparent'}}}%%

flowchart LR
    producer(Order Service) -- fa:fa-envelope --> topic[Topic] -- fa:fa-envelope --> con1(Inventory Service) & con2(Shipping Service) & con3(Notification Service)

    style producer fill: #1971c2, stroke: #a5d8ff
    style topic fill: #1e1e1e, stroke: #d9d9d9
    style con1 fill: #e03131, stroke: #ffc9c9
    style con2 fill: #2f9e44, stroke: #b2f2bb
    style con3 fill: #f08c00, stroke: #ffec99

    linkStyle 0,1,2,3 stroke-dasharray: 9,5,stroke-dashoffset: 900,animation: dash 25s linear infinite;
```

# Event Streams

A {{<color "success">}}high-throughput{{</color>}}, {{<color "success">}}append-only{{</color>}}, {{<color "success">}}durable{{</color>}} {{<color "emphasize1">}}log model{{</color>}} (such as Apache Kafka) where messages (events) are {{<color "emphasize2">}}stored sequentially{{</color>}} and {{<color "emphasize2">}}can be replayed{{</color>}} or {{<color "emphasize2">}}read independently{{</color>}} by multiple consumer groups at their own pace.

Best used for big data pipelines, activity tracking, audit logging, and state reconstruction ({{<color "warning">}}Event Sourcing{{</color>}}).

# Competing Consumers

**Competing consumers** is a pattern where multiple consumer instances compete to process messages {{<color "emphasize2">}}from a single channel{{</color>}}, with each message being handled by {{<color "emphasize2">}}only one instance{{</color>}}.

- In a traditional **{{<color "warning">}}message queue{{</color>}}**, the channel is the queue itself. All consumers {{<color "emphasize2">}}pull from the same queue{{</color>}}; the broker {{<color "emphasize2">}}distributes messages{{</color>}} round‑robin or via other strategies. That’s the classic competing consumers model.
- In **{{<color "warning">}}event streaming{{</color>}}** (Kafka), the same effect is achieved with a **consumer group**: the consumers {{<color "emphasize2">}}“compete” for partitions{{</color>}}. Since each partition is consumed by only one consumer in the group, the load is spread. If you have 10 consumers and 10 partitions, they’re essentially competing consumers at the partition level.
- The main difference: in a queue, {{<color "emphasize1">}}you can have more consumers than messages{{</color>}} and they all stay idle; in streaming, {{<color "emphasize1">}}scale is hard-capped by partition count{{</color>}} so you **cannot** have more consumers than partitions for a topic (excess consumers remain idle).
- In Kafka, Queue-like competing consumers can be achieved via {{<color "warning">}}Share Groups{{</color>}} ({{<color "danger">}}KIP-932{{</color>}}).
