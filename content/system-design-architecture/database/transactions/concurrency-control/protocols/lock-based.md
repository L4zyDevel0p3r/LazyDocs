---
title: Lock-based (Pessimistic)
order: 1
id: 21da628d-ff9f-40dc-a6bb-5c56c7fbf25c
---

Before accessing something, acquire a lock.

If another transaction wants to access the same data simultaneously, it must wait.

```
       T1       |         T2
     LOCK A     |    LOCK A - wait
    modify A    |         wait
 RELEASE LOCK A |     ACQUIRE LOCK
```

So T2 doesn't interfere.

# Lock Types

## Shared Lock - S

Used for reading.

Multiple transactions can hold shared locks simultaneously.

```
   T1    |    T2
S-lock A | S-lock A
```

Because they're both reading.

Rules:

- If a transaction has a shared lock on a data item, it can read the item but not update it.
- If a transaction has a shared lock on the data item, other transactions can obtain shared lock on the data item but no exclusive locks.

## Exclusive Lock - X

Used for writing.

Only one transaction can hold it.

```
   T1    |       T2
X-lock A | X-lock A - wait
```

Rules:

- If a transaction has an exclusive lock on a data item, it can both read and update the data item.
- If a transaction has an exclusive lock on the data item, then other transactions cannot obtain either a shared lock or exclusive lock on the data item.

## Compatibility

Mixing shared with exclusive locks causes incompatibility. In this situation, one type must wait for the other to release.

|   -   |    S    |   X    |
| :---: | :-----: | :----: |
|   S   |  Exec   |  Wait  |
|   X   |  Wait   |  Wait  |

# Simplistic Locking

Requires a transaction to acquire a lock before modifying data and release it immediately after the operation finishes.

# Two-Phase Locking

**Two-Phase Locking** says a transaction has two locking phases:

## Growing Phase

The transaction may acquire locks (shared or exclusive) on data items, but it cannot release any locks. The point where the final lock is acquired is called the **lock point**.

## Shrinking Phase

The transaction may release locks, but it cannot acquire any new locks. Once the first lock is released, the transaction enters this phase.

## Variants

There are variants such as:

### Strict 2PL

Holds exclusive locks until the transaction commits or aborts, preventing cascading rollbacks.

### Rigorous 2PL

Holds all locks (both shared and exclusive) until the transaction commits or aborts.

### Conservative 2PL

Also known as:

- Static 2PL
- Pre-Claiming 2PL

Requires a transaction to pre-declare and acquire all necessary locks before it starts running, which avoids deadlocks.
