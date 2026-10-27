---
title: Semantics
icon: streamline/manual-book
order: 0
id: aeb02262-bad6-4711-abb0-5d8819325abc
---

# Read Before Writing

This document must only provide a general idea of ​​the semantic. For example, what it is, how it works and why it is used.

Any in-depth explanation or anything else that makes the document long and complicated must either be referenced to outer resources or described in a sub document.

---

# Architecture Decision Record

**ADR** is a short, concise document that {{<color "emphasize1">}}captures a single, important architectural choice{{</color>}} along with its {{<color "emphasize2">}}context{{</color>}}, {{<color "emphasize2">}}rationale{{</color>}}, and {{<color "emphasize2">}}consequences{{</color>}}.

#### Core Components

- **Title:** A short, descriptive name numbered sequentially (e.g., `0001-use-postgresql.md`).
- **Status:** Current state such as _{{<color "info">}}Proposed{{</color>}}_, _{{<color "success">}}Accepted{{</color>}}_, _{{<color "danger">}}Rejected{{</color>}}_, or _{{<color "warning">}}Superseded{{</color>}}_.
- **Context:** The forces, background, and technical or business constraints driving the decision.
- **Decision:** The chosen path stated clearly in active voice.
- **Consequences:** The resulting trade-offs, positive benefits, and accepted technical debt.

#### Why Use it?

- **Preserves "Why":** Prevents design rationale from fading or staying locked in developer brains over time.
- **Improves Onboarding:** Helps new engineers or AI assistants quickly understand history without guessing.
- **Immutable History:** Accepted records are never edited; if a choice changes, a new ADR explicitly supersedes the old one.
- **Version Controlled:** Typically stored as lightweight Markdown files right next to the source code in a GitHub repository.

#### Read More

[the ADR GitHub organization](https://adr.github.io/)

[Templates, examples, and guidance for recording architecture decisions](https://architecture-decision-record.github.io/)

---

# Instrumentation

**Instrumentation** is the practice of {{<color "emphasize1">}}adding special code{{</color>}} or sensors to an application to {{<color "emphasize1">}}monitor{{</color>}}, {{<color "emphasize1">}}measure{{</color>}}, and {{<color "emphasize1">}}collect data{{</color>}} about its {{<color "emphasize2">}}performance{{</color>}}, {{<color "emphasize2">}}behavior{{</color>}}, and {{<color "emphasize2">}}health{{</color>}} at runtime.

#### What it Collects

Instrumentation typically gathers telemetry data often grouped as **{{<color "emphasize1">}}MELT{{</color>}}**:

- **Metrics:** Numerical data over time (e.g., CPU load, memory consumption, request latency, and throughput).
- **Events:** Specific notable occurrences or state changes in the application.
- **Logs:** Text records of operations, warnings, or error messages.
- **Traces:** A map of how a request travels across different functions, microservices, or databases (distributed tracing).

#### Why it Matters

- **Application Performance Monitoring (APM):** Helps find slow database queries, memory leaks, and high-latency bottlenecks.
- **Debugging & Diagnostics:** Gives engineers deep trace info to find the root cause of crashes in production.
- **Observability:** It transforms a "black box" application into a transparent system where you can track health and behavior in real time.
- **Security (RASP):** Embedding sensors to detect and block malicious attacks from inside the app as they happen.

---

# Orchestration

**Orchestration** is the {{<color "emphasize1">}}coordinated execution{{</color>}} of multiple automated tasks, services, and systems into {{<color "emphasize1">}}a single, logical, end-to-end workflow{{</color>}}.

Think of automation as a single musician playing an instrument, whereas orchestration is the conductor leading the entire orchestra so that every part plays the right notes at the right time.

#### Common Types of Software Orchestration

One example is **{{<color "emphasize1">}}Container Orchestration{{</color>}}**. It manages the deployment, scaling, networking, and health of containerized applications across clusters of servers. Like **{{<color "emphasize2">}}Kubernetes{{</color>}}**.

Another example is **{{<color "emphasize1">}}CI/CD Pipeline Orchestration{{</color>}}**. It chains together code commits, automated testing, security scans, and production deployments. Tools like **{{<color "emphasize2">}}Jenkins{{</color>}}** or **{{<color "emphasize2">}}GitHub Actions{{</color>}}** handle this flow.

#### Key Benefits

- **Dependency Management:** Ensures `Task-B` does not start until `Task-A` finishes successfully.
- **Error Handling & Retries:** Automatically logs failures, triggers alerts, or rolls back to a stable previous version if something breaks.
- **Resource Optimization:** Scales up compute or cloud resources during peak demand and scales them back down to save costs.

---

# Dry Run

A **dry run** is a {{<color "emphasize1">}}simulated test{{</color>}} of a system performed before the real thing happens. The goal is to {{<color "emphasize2">}}spot mistakes{{</color>}}, {{<color "emphasize2">}}test equipment{{</color>}}, {{<color "emphasize2">}}check timing{{</color>}}, and {{<color "emphasize2">}}fix problems{{</color>}} safely {{<color "emphasize1">}}without real-world consequences{{</color>}}.

#### How it Works

It simulates the operation, checks permissions and syntax, and prints out {{<color "emphasize1">}}what{{</color>}} _{{<color "emphasize1">}}would{{</color>}}_ {{<color "emphasize1">}}happen{{</color>}} (e.g., which files would be deleted or which API calls would be made) {{<color "emphasize2">}}without actually executing the changes{{</color>}}.

#### Why Use it?

It prevents destructive mistakes (like wiping a database or misconfiguring cloud infrastructure) before running the program live.
