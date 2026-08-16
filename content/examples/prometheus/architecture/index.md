---
title: Architecture
order: 2
icon: layers
---

# Prometheus Architecture

The Prometheus server pulls metrics from exporters and service discovery,
stores them, and evaluates recording rules and alerts.

| Component | Role |
| --- | --- |
| Prometheus server | Scrapes, stores, evaluates rules |
| Retrieval | Pull model over HTTP |
| TSDB | Local storage with compression |
| Alertmanager | Funnels alerts to receivers |

- [Prometheus Server](/examples/prometheus/architecture/prometheus-server/)
- [Data Collection](/examples/prometheus/architecture/data-collection/)