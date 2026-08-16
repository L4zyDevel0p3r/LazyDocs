---
title: Prometheus
order: 1
icon: gauge
id: prom
---

# Prometheus

This is the **`index.md` convention** in action — the exact tree from the
brief:

```text
content/examples/prometheus
├── index.md                 ← this page
├── what-is-prometheus.md    ← child leaf
├── architecture
│   ├── index.md
│   ├── prometheus-server.md
│   └── data-collection.md
└── metrics
    ├── index.md
    ├── counter.md
    ├── gauge.md
    ├── histogram.md
    └── summary.md
```

Here `index.md` (not `_index.md`) is the directory page; everything else in
the directory renders as its children. Both spellings are equivalent.

- [What is Prometheus](/examples/prometheus/what-is-prometheus/)
- [Architecture](/examples/prometheus/architecture/)
- [Metrics](/examples/prometheus/metrics/)