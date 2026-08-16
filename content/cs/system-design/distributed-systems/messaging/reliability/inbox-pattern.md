---
title: Inbox Pattern
order: 2
icon: code
---

# Inbox Pattern

The inbox pattern is the receiving-side counterpart to the
[outbox pattern](/cs/system-design/distributed-systems/messaging/reliability/outbox-pattern/).

- Guarantees idempotent delivery at the consumer
- Deduplicates by a message-id stored in an `inbox` table
- Works with the outbox to give exactly-once end to end

A leaf page, ordered second under **Reliability**.