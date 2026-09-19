---
title: Multi-Version Concurrency Control
order: 4
id: 845ba044-5ad6-4441-b984-9fc5cd2af7e7
---

While traditional protocols overwrite data in place, **MVCC never overwrites existing data**. Instead, every time a data item is modified, the database creates a **new timestamped version** of that object.

# The Philosophy

> Readers Never Block Writers, Writers Never Block Readers.

In traditional lock-based systems, if transaction A is writing to a row, transaction B must wait to read it. MVCC solves this bottleneck:

- When a transaction **reads** data, it sees a older, consistent snapshot of the data (a specific historical version) matching the point in time the transaction started. So different transactions can see different versions depending on their snapshot.
- When a transaction **writes** data, it creates a brand-new version of the data in parallel.
- Because reads and writes happen on different versions, they **never block each other**.

# Integration with the Three Families

MVCC is almost **always** combined with elements of the classic families to manage how these multiple versions are validated and cleaned up:

## MVCC + Lock-Based (MV2PL)

Used by databases like **PostgreSQL** and **MySQL (InnoDB)**. It uses locks to manage concurrent writes (preventing two transactions from modifying the same row at the same time), but reads remain completely lock-free because they just look at older versions.

## MVCC + Optimistic (MVOCC)

Used by many modern in-memory or distributed databases. Transactions modify data locally on new versions, and a validation phase checks for write-write conflicts at the very end before making the new versions visible globally.

## MVCC + Timestamp Ordering (MVTO)

The oldest version of MVCC, where transaction timestamps strictly dictate which version of a record a reader is allowed to see.

# Lifecycle

Imagine a single row being updated over time. Each row implicitly contains hidden metadata columns (usually a **Creation Timestamp/Transaction ID** and a **Deletion Timestamp/Transaction ID**).

```
[Row Version 1] ──> Created by Tx 100 ──> Deleted/Superseded by Tx 200
       │
       ▼
[Row Version 2] ──> Created by Tx 200 ──> Active (No deletion timestamp)
```

1. **Isolation:** If Transaction 150 starts, it will automatically bypass Version 2 (created by Tx 200) and read Version 1, because Version 1 matches its point-in-time view of the world.
1. **Garbage Collection (Vacuuming):** Because old versions accumulate over time (often called "bloat"), MVCC systems require a background process to permanently delete old, obsolete versions that no active transaction can see anymore.
