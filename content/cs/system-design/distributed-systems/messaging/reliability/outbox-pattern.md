---
title: Outbox Pattern
order: 1
icon: code
id: outbox-01
---

# Outbox Pattern

The outbox pattern writes the message to a database table **in the same
transaction** as the domain change, then a relay publishes it to the broker.

## Why it exists

- Atomicity between your data and the message
- No double writes to keep in sync
- At-least-once is achievable by replay

## A minimal flow

1. Write to the `outbox` table in the domain transaction.
2. A relay worker polls the table.
3. It publishes to the broker and marks rows `processed`.

This page deliberately has `id: outbox-01` in its front matter — it is the
**target of the stable UUID links** shown on
[Links & Images](/guide/links-images/).

> Nesting talk: this is the deepest page of the demotree — five levels under
> **Computer Science**.