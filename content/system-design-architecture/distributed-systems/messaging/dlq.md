---
title: Dead Letter Queue
icon: streamline/delete-tag
order: 4
id: 04d18e4e-0c56-47a2-bd1c-8243a2a6f39c
---

A **Dead Letter Queue** is a {{<color "emphasize1">}}special queue{{</color>}} (or {{<color "emphasize1">}}topic{{</color>}}, or even a {{<color "emphasize1">}}database table{{</color>}}) where messages that cannot be processed successfully are moved after exhausting all retry attempts.

Instead of blocking the main queue or losing the failed message forever, you **sideline it** to the DLQ. The message is preserved for {{<color "warning">}}inspection{{</color>}}, {{<color "warning">}}manual intervention{{</color>}}, or {{<color "warning">}}automated recovery{{</color>}}.

Without a DLQ, when a consumer keeps failing on a message, you have two bad options:

- **{{<color "accent">}}Keep retrying forever{{</color>}}** &rarr; clogs the queue, blocks subsequent messages.
- **{{<color "accent">}}Discard the message{{</color>}}** &rarr; data loss, no record of the failure.

The DLQ gives you a third, safe option: **{{<color "emphasize2">}}move it aside and keep going{{</color>}}**.

# How it Works

1. Consumer reads a message from the main queue.
2. Processing fails (e.g., invalid payload, external service down, bug).
3. The message is retried a configurable number of times (often with backoff).
4. After the last retry, instead of discarding it, the consumer (or broker) publishes the message to a separate **dead letter queue**.
5. The consumer then **acknowledges** the original message, so it’s removed from the main queue.
6. A monitoring system (or human) inspects the DLQ later: fix the underlying issue, then re-publish the messages back to the main queue for reprocessing.

# Key Characteristics

- **{{<color "warning">}}Isolation{{</color>}}**: Poison messages don’t halt the entire stream.
- **{{<color "warning">}}Observability{{</color>}}**: DLQ depth becomes a health metric; alerts can be triggered.
- **{{<color "warning">}}Durability{{</color>}}**: Failed messages are not lost; you have a chance to fix and replay.
- **{{<color "warning">}}Implementation{{</color>}}**: Can be a built-in broker feature (e.g., {{<color "info">}}RabbitMQ’s Dead Letter Exchange{{</color>}}, {{<color "info">}}Amazon SQS DLQ redrive{{</color>}}, {{<color "info">}}Kafka’s “dead letter topic”{{</color>}} configured manually) or custom logic in the consumer (like a database table).
