---
title: Validation-based (Optimistic)
order: 2
id: e06e4033-6ee1-4e9f-8d9b-b9d03b1f578d
---

Transactions are allowed to execute freely without locks or timestamp checks during their execution phase. Conflicts are only checked right before the transaction saves its changes.

# Optimistic Concurrency Control

Transactions are executed in a private workspace through three distinct phases:

1. **Read Phase:** The transaction reads data from the database and writes changes to local, private buffers.
1. **Validation Phase:** The DBMS checks if committing these changes will violate data serializability by conflicting with concurrently executing transactions.
1. **Write Phase:** If validation succeeds, the private changes are copied permanently to the database. If it fails, the local changes are discarded, and the transaction restarts.
