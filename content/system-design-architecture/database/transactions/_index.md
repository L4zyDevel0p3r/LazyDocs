---
title: Transactions
icon: transactions
order: 1
id: a82872d6-ab08-4a4e-95ac-f56309d425c9
---

A **transaction** is a group of database operations that the database treats as {{<color "emphasize1">}}one logical, indivisible unit{{</color>}}. If all steps succeed, the entire operation is saved. If any step fails, the system {{<color "emphasize2">}}rolls back{{</color>}} to its original state, ensuring data remains accurate and uncorrupted.

# ACID

Transactional operations are typically defined by four core rules:

## Atomicity

> All or nothing

Transactions are treated as {{<color "emphasize1">}}a single indivisible unit{{</color>}}. If any part of the transaction fails, the entire transaction is {{<color "emphasize1">}}rolled back{{</color>}}, leaving the database unchanged. It means that if a process has multiple steps, **{{<color "emphasize2">}}either every single step completes successfully, or none of them happen at all{{</color>}}**.

Transaction management systems often use logging mechanisms to enable this rollback feature.

## Consistency

> Valid state

The database moves from {{<color "emphasize1">}}one valid state to another valid state{{</color>}}. Any data written during a transaction must always {{<color "emphasize2">}}adhere to all predefined rules, constraints, and relationships{{</color>}} (like foreign keys). If a transaction violates these rules, it is {{<color "emphasize1">}}rejected{{</color>}}.

## Isolation

> Concurrent access

Isolation is all about how concurrent transactions interact with eath other. It determines {{<color "emphasize2">}}how much one transaction is allowed to observe the effects of another{{</color>}}.

Read: {{<ref-uuid "592f9a3d-0675-48c2-9d76-fedc0b2b1007" />}}

## Durability

> Persistence

Once a transaction is committed, its changes are {{<color "emphasize1">}}permanently stored{{</color>}} in the database. It will {{<color "emphasize1">}}remain intact{{</color>}} even in the event of a {{<color "emphasize2">}}system crash, power loss, or error{{</color>}}.

It's usually achieved by writing transaction logs or using write-ahead logging (WAL) to persist changes to disk before confirming the commit.

In distributed databases, durability also means replicating data across multiple nodes. So if one node goes down, you don't lose any committed transactions - they're safely stored on the other nodes.

# States

**Transaction states** track a transaction's lifecycle from start to finish so the system can {{<color "emphasize2">}}ensure reliability{{</color>}} and {{<color "emphasize2">}}recover from errors{{</color>}}.

A transaction in a database can be in one of the following states:

```mermaid
stateDiagram-v2
    classDef active color: black, fill:#4FC9A4, stroke:#148563;
    classDef yellow color: black, fill:#FBC751, stroke:#E88212;
    classDef green color: black, fill:#B7E07E, stroke:#74A32D;
    classDef orange color: black, fill:#FE9B4B, stroke:#D94E15;
    classDef red color: black, fill:#FC9493, stroke:#CC3536;
    classDef gray color: black, fill:#8E8E8D, stroke:#363C41;

    Active:::active --> PartiallyCommitted : Read/Write
    PartiallyCommitted:::yellow --> Committed : Permanent Changes
    Committed:::green --> Terminated:::gray
    Active --> Failed:::orange : Failure
    PartiallyCommitted --> Failed : Failure
    Failed --> Aborted:::red : Rollback
    Aborted --> Terminated
```

## Active

The initial state where read and write operations execute in main memory (RAM).

## Partially Committed

All operations finish executing, but changes are still in memory and not yet permanently saved.

## Committed

Commit checks pass and all changes are permanently written to storage.

## Failed

An {{<color "warning">}}error{{</color>}}, {{<color "warning">}}constraint violation{{</color>}}, or {{<color "warning">}}system failure{{</color>}} stops normal execution. A failed transaction {{<color "emphasize2">}}can no longer proceed further{{</color>}}.

## Aborted

If the transaction has reached a failed state, changes are {{<color "emphasize2">}}rolled back{{</color>}} to restore the database to its prior state.

The database recovery module can select one of the two operations after a transaction aborts:

- {{<color "accent">}}Restart the transaction{{</color>}}
- {{<color "accent">}}Kill the transaction{{</color>}}

## Terminated

The final state after committing or aborting, where allocated resources are released.

# Concurrency Stack Hierarchy

```
TRANSACTIONS
│
├── ACID
│   ├── Atomicity
│   ├── Consistency
│   ├── Isolation
│   └── Durability
│
└── CONCURRENCY
    │
    ├── Concurrency Problems
    │   ├── Dirty Read
    │   ├── Non-repeatable Read
    │   ├── Phantom Read
    │   ├── Lost Update
    │   ├── Serialization Anomaly
    │   └── Write Skew
    │
    ├── Isolation Levels
    │   ├── Read Uncommitted
    │   ├── Read Committed
    │   ├── Repeatable Read
    │   ├── Serializable
    │   ├── Snapshot Isolation
    │   └── Read Committed Snapshot Isolation
    │
    ├── Concurrency Control
    │   │
    │   ├── Conflict Strategies
    │   │   ├── Pessimistic
    │   │   └── Optimistic
    │   │
    │   └── Protocols
    │       │
    │       ├── Lock-based (Pessimistic)
    │       │   │
    │       │   ├── Lock Types
    │       │   │   ├── Shared Lock
    │       │   │   └── Exclusive Lock
    │       │   │
    │       │   ├── Simplistic
    │       │   │
    │       │   └── 2PL
    │       │       ├── Strict 2PL
    │       │       ├── Rigorous 2PL
    │       │       └── Conservative 2PL
    │       │
    │       ├── Validation-based (Optimistic)
    │       │   └── Optimistic Concurrency Control
    │       │
    │       ├── Timestamp-based
    │       │   ├── Timestamp Ordering
    │       │   └── Thomas Write Rule
    │       │
    │       └── MVCC
    │           ├── MV2PL
    │           ├── MVOCC
    │           └── MVTO
    │
    └── Schedules
```
