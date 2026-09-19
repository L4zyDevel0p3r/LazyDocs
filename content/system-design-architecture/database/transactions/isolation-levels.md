---
title: Isolation Levels
order: 2
id: 592f9a3d-0675-48c2-9d76-fedc0b2b1007
---

# Standard Isolation Levels

The SQL standard defines 4 isolation levels based on **phenomena** (Dirty Reads, Non-Repeatable Reads, Phantom Reads):

## Read Uncommitted

This is the lowest isolation level.

In this level, {{<color "warning">}}Dirty Reads{{</color>}} are **allowed**, so one transaction may see not-yet-committed changes made by other transactions.

### Note about PostgreSQL

PostgreSQL's Read Uncommitted mode behaves like Read Committed. This is because it is the only sensible way to map the standard isolation levels to PostgreSQL's multiversion concurrency control architecture.

## Read Committed

This level prevents {{<color "warning">}}Dirty Reads{{</color>}} by making sure a transaction can only see committed data.

But it can still have {{<color "warning">}}Non-Repeatable{{</color>}} and {{<color "warning">}}Phantom Reads{{</color>}}.

## Repeatable Read

The repeatable read isolation level prevents {{<color "warning">}}Non-Repeatable Reads{{</color>}} by giving each transaction a consistent snapshot of the data.

But it can still have {{<color "warning">}}Phantom Reads{{</color>}}.

### Note about implementation

There is a crucial distinction between the SQL standard’s definition of `REPEATABLE READ` and how it's implemented in modern databases:

- The **SQL standard** defines `REPEATABLE READ` as preventing {{<color "warning">}}Non-Repeatable Reads{{</color>}} but allowing for **{{<color "warning">}}Phantom Reads{{</color>}}**.
- Some modern databases like PostgreSQL use a specific concurrency control technique called **Snapshot Isolation** to implement `REPEATABLE READ`. Which prevents both {{<color "warning">}}Non-Repeatable Reads{{</color>}} and {{<color "warning">}}Phantom Reads{{</color>}}.

### Note about PostgreSQL

- PostgreSQL's Repeatable Read implementation does not allow {{<color "warning">}}Phantom Reads{{</color>}}. This is acceptable under the SQL standard because the standard specifies which anomalies must **not** occur at certain isolation levels; higher guarantees are acceptable.
- The Repeatable Read isolation level is implemented using a technique known as **Snapshot Isolation**. Differences in behavior and performance may be observed when compared with systems that use a traditional locking technique that reduces concurrency. Some other systems may even offer Repeatable Read and Snapshot Isolation as distinct isolation levels with different behavior. The permitted phenomena that distinguish the two techniques were not formalized by database researchers until after the SQL standard was developed.

## Serializable

The highest level of isolation which provides the strongest consistency and prevents all anomalies, but will slow things down.

It executes concurrent transactions in a way that the result seems like they ran one after another.

From PostgreSQL docs:

> Any concurrent execution of a set of Serializable transactions is guaranteed to produce the same effect as running them one at a time in some order.
>
> Due to the definition of Serializable, none of concurrency phenomena are possible at that level.
> Because if the effect of the transactions must be consistent with having been run one at a time, how could you see any phenomena caused by interactions?

### Note about PostgreSQL

The Serializable isolation level is implemented using a technique known as **Serializable Snapshot Isolation**, which builds on Snapshot Isolation by adding checks for **{{<color "warning">}}serialization anomalies{{</color>}}**. Some differences in behavior and performance may be observed when compared with other systems that use a traditional locking technique.

# Extra Isolation Levels

Because the SQL standard is notoriously vague on how to implement the standard isolation levels, most databases don't strictly follow the standard's definitions.

Instead, they offer combinations of **{{<color "emphasize1">}}Pessimistic Locking{{</color>}}** (using row locks) and **{{<color "emphasize1">}}Optimistic MVCC{{</color>}}**.

## Snapshot Isolation

**Snapshot Isolation** is a concurrency control mechanism.

Instead of locking rows so other transactions can't change them, the database does this:

- When a transaction starts, the database gives it a **snapshot** of the entire database as it existed at that exact moment in time (based on a system-wide transaction counter).
- All reads in that transaction see this frozen snapshot.
- When the transaction wants to **write** (update/delete), it checks if any other transaction that committed after its snapshot started has already modified the same row. If so, it aborts with a **serialization failure**.

Because reads are from a frozen snapshot, Snapshot Isolation automatically prevents **{{<color "warning">}}Non-Repeatable Reads{{</color>}}** and **{{<color "warning">}}Phantom Reads{{</color>}}**. But still allows **{{<color "warning">}}Write Skew{{</color>}}**.

MVCC is a common mechanism for implementing this kind of behavior.

But keep in mind that MVCC is a concurrency-control mechanism. Snapshot Isolation is an isolation model/behavior.

They're related, but they're not synonyms.

## Read Committed Snapshot Isolation

It is essentially a database-specific way of implementing **READ COMMITTED** using row versions/snapshots rather than traditional blocking reads.

Normally, at `READ COMMITTED`, every single query gets a brand new snapshot. So, if you run the same `SELECT` twice inside one transaction, you might get different results (Non-Repeatable Read).

With **RCSI** enabled (which is common in Microsoft SQL Server and Oracle):

- `READ COMMITTED` still uses snapshots for reads (no locks, no Dirty Reads).
- But instead of a new snapshot per query, **every statement gets its own fresh snapshot** of committed data at the moment that statement begins.

# Summary Table

Lower isolation levels can lead to inconsistencies by trading some consistency for better performance.

| Isolation Level  | Dirty Read             | Non-Repeatable Read | Phantom Read           | Serialization Anomaly |
| ---------------- | ---------------------- | ------------------- | ---------------------- | --------------------- |
| Read Uncommitted | Allowed, but not in PG | Possible            | Possible               | Possible              |
| Read Committed   | Not possible           | Possible            | Possible               | Possible              |
| Repeatable Read  | Not possible           | Not possible        | Allowed, but not in PG | Possible              |
| Serializable     | Not possible           | Not possible        | Not possible           | Not possible          |

# Important Concept

You might think:

```sql
READ COMMITTED
     =
some particular locking algorithm
```

But that's not necessarily true.

An isolation level describes **what behavior you get**, while the database is free to implement that behavior using various internal mechanisms.

The same conceptual isolation guarantee can potentially be implemented differently by different database systems.

So, when reading documentation: **Ignore the labels** (Repeatable Read, Snapshot, Serializable) and focus only on **what phenomena are prevented** and **when the snapshot is taken** (start of transaction vs. start of statement). That tells you the actual behavior.
