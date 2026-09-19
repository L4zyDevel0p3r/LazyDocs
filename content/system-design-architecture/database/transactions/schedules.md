---
title: Schedules
order: 4
id: 788bccdd-70c8-437b-8944-c0683933e52a
---

Scheduling is the process of determining the order in which transactions are executed. When multiple transactions run concurrently, scheduling ensures that operations are executed in a way that prevents conflicts or overlaps between them.

For example, for transactions:

```
T1:
read(A)
write(A)

T2:
read(A)
write(A)
```

One possible schedule is:

```
T1: read(A)
T1: write(A)
T2: read(A)
T2: write(A)
```

Or:

```
T1: read(A)
T2: read(A)
T1: write(A)
T2: write(A)
```

Or:

```
T1: read(A)
T2: read(A)
T2: write(A)
T1: write(A)
```

Database theory studies which schedules are safe.

# Serial vs Concurrent Schedules

In **serial schedule**, transactions execute one after another without interleaving., i.e., no transaction starts until a running transaction has ended.

- Only one transaction runs at a time.
- No concurrency issues.
- Simple and always consistent.
- But serial execution is slow.

On the other hand, in non-serial (concurrent) schedule, transactions execute in an interleaved manner. Which:

- Allows concurrency.
- Must be checked for correctness.
- May or may not be serializable.

The big question becomes:

> Can we get the performance of concurrency while producing results equivalent to some safe serial execution?

This leads to: **Serializability**.

# Serializability

A schedule is **serializable** if its result is equivalent to some serial execution. Or in other words, a non-serial schedule that behaves like a serial schedule.

You can think of serializability as:

> Concurrency happened, but the result is as if transactions had been executed safely one after another.

This is a central concept in database concurrency.
