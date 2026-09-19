---
title: Protocols
order: 2
id: 9c35bf5b-60d8-4464-a011-451cde33e0ce
---

Concurrency Control Protocols are generally categorized into **three major families**, each based on a different underlying philosophy regarding how frequently data conflicts occur.

| Family           | Philosophy    | Conflict Detection         | Overhead                           | Best Suited For                     |
| ---------------- | ------------- | -------------------------- | ---------------------------------- | ----------------------------------- |
| Lock-based       | Pessimistic   | Prevented before operation | High (Lock management & deadlocks) | High-conflict environments          |
| Validation-based | Optimistic    | Checked after operation    | Low (Until validation phase)       | Low-conflict / Read-heavy workloads |
| Timestamp-based  | Deterministic | Checked during operation   | Medium (Maintaining timestamps)    | Distributed systems                 |

| Family           | How it handles Reads vs. Writes                     | Key Advantage                                 | Main Drawback                                          |
| ---------------- | --------------------------------------------------- | --------------------------------------------- | ------------------------------------------------------ |
| Lock-Based (2PL) | Reads block Writes; Writes block Reads.             | Simple data model, high consistency.          | High contention and deadlock risks.                    |
| Optimistic (OCC) | No blocking, but checked at the very end.           | Extremely fast if conflicts are rare.         | Wasted work if transaction aborts late.                |
| Timestamp (TO)   | Evaluated on single data item via strict ordering.  | Good for distributed environments.            | High abort/restart rates under contention.             |
| MVCC (Hybrid)    | Reads NEVER block Writes; Writes NEVER block Reads. | Massive read concurrency and high throughput. | Storage overhead (bloat) and needs garbage collection. |
