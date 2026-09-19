---
title: Timestamp-based
order: 3
id: 28684d5e-5c2f-40e7-a201-3276fbaba4b2
---

This family does not use locks. Instead, it determines the execution order of transactions beforehand by assigning each transaction a unique, monotonically increasing **timestamp** when it starts.

# Timestamp Ordering

Transactions are ordered based on their timestamps. If an older transaction tries to read or write a value that a newer transaction has already modified, the older transaction is aborted and restarted.

# Thomas Write Rule

A modification of the basic TO protocol that optimizes write operations. It simply ignores obsolete write operations rather than aborting the entire transaction, safely violating strict serializability to improve performance.
