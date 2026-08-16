---
title: Counter
order: 1
icon: note
---

# Counter

Counter is a cumulative value that only increases and resets on restart.

```yaml
- record: job:http_requests_total:rate5m
  expr: sum(rate(http_requests_total[5m])) by (job)
```