---
title: Conflict Strategies
order: 1
id: be0bf69b-b7af-48d6-bb20-4a61909142d7
---

# Pessimistic

Conflicts are likely. Prevent them before they happen.

```
T1:
 LOCK row
    ↓
   work
    ↓
  COMMIT
    ↓
  UNLOCK
```

# Optimistic

Conflicts are rare. Let transactions proceed and check later.

```
T1:
      Read
        ↓
      Work
        ↓
     Validate
     /      \
  Valid?     Conflict?
    ↓            ↓
Commit      Abort / Retry
```

# OCC

An Optimistic Concurrency Control transaction looks like:

```
       READ
         ↓
      COMPUTE
         ↓
     VALIDATE
       /   \
     OK    conflict
     ↓       ↓
  COMMIT   ABORT / RETRY
```

For example:

```
T1 reads row A
T2 changes row A
T1 tries to commit

       ↓

T1 discovers:

"A changed since I read it."

       ↓

ABORT / RETRY
```

No long-running lock was necessarily needed.

# PCC

This is basically the other philosophy:

```
Pessimistic
    ↓
Assume conflict
    ↓
Protect resources early
    ↓
Usually locking
```

So:

```
Concurrency Control
│
├── Pessimistic approaches
│      └── often locking
│
└── Optimistic approaches
       └── validation / conflict detection
```

# An important correction

Don't make this mental model:

```
Pessimistic = locks
Optimistic = MVCC
```

MVCC isn't inherently synonymous with optimistic concurrency. And locking isn't exclusively "pessimistic" in every theoretical sense.

These concepts classify different dimensions.

A better mental model is:

```
                    CONCURRENCY CONTROL
                           │
            ┌──────────────┼──────────────┐
            │              │              │
         Locking          MVCC           OCC
            │              │              │
       block conflicts   versions      detect conflicts
```

And independently:

```
             CONFLICT STRATEGY
                  │
          ┌───────┴───────┐
          ↓               ↓
     Pessimistic       Optimistic
     "prevent"         "detect"
```

There is overlap, but they're not the same taxonomy.
