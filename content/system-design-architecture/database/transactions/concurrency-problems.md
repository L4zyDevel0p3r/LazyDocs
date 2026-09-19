---
title: Concurrency Problems
order: 1
id: b020d3e2-3aef-4176-9e2d-bcd9c6bf956c
---

# Dirty Read

A dirty read happens when a transaction sees data that was changed by another transaction that hasn't been committed yet.

If the uncommitted transaction rolls back, the other transaction has data that never truly existed.

# Non-repeatable Read

This happens when a transaction reads the same data twice and gets different results, because another transaction changed the data in between.

# Phantom Read

Phantom read happens when a transaction re-runs a query and gets different results because another transaction added or deleted rows that match the search criteria.

# Lost Update

Lost update happens when two concurrent transactions read and write the same data:

| Operation      | T1                 | T2                 |
| -------------- | ------------------ | ------------------ |
| READ(balance)  | 100                | 100                |
| ADD            | balance + 20 = 120 | balance + 50 = 150 |
| WRITE(balance) | 120                | 150                |

T1's update has effectively disappeared.

# Serialization Anomaly

The result of successfully committing a group of transactions is inconsistent with all possible orderings of running those transactions one at a time.

# Write Skew

Example:

Two doctors are on call. The rule is: "At least one doctor must be on call."

1. Transaction A reads: Doctor 1 is On, Doctor 2 is On.
1. Transaction B reads: Doctor 1 is On, Doctor 2 is On.
1. Transaction A updates Doctor 1 to Off. (Checks snapshot: Doctor 2 is still On, so rule is fine).
1. Transaction B updates Doctor 2 to Off. (Checks snapshot: Doctor 1 is still On, so rule is fine).
1. Both commit. Now both doctors are Off, breaking the rule.
