---
title: Histogram
order: 3
icon: gauge
---

# Histogram

Histograms sample observations into configurable buckets. Useful for latency:

```promql
histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))
```