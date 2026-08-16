---
title: Structure & Menu
icon: layers
order: 2
id: structure
---

# Structure & Menu

The left menu is generated from your `content/` tree — you never configure
it manually. These are the exact rules.

## How items appear

The site scans `content/` and turns it into an ordered list:

- **Every Markdown file** (regular or `index.md`) becomes one menu item.
- A directory that contains Markdown has a page for the directory itself:
  - `_index.md` → Hugo's native section convention (recommended).
  - `index.md` inside a directory → identical result, also supported
    (see the Prometheus example in [Examples](/examples/prometheus/)).
  - `index.md` at the **top level** is *not* recommended — put your home
    content in `content/_index.md` instead so it can have children.
- A file whose path starts with `<dir>/index` **is** the `<dir>` page, so the
  items *inside* that directory render as its children — this is what gives
  you nested, collapsible branches.
- The home page (`content/_index.md`) is rendered as the site landing page
  but is **not** listed in the menu.

## Ordering

Each page can set an `order` number in front matter; items are sorted by it
(ascending, ties broken by filename). No `order` → falls back to a stable,
deterministic order from the file path, so pages still render in a useful
sequence without extra work.

```markdown
---
title: Outbox Pattern
order: 1
---
```

Nested levels keep their own independently-sorted order:

1. Delivery Semantics ……… `order: 1`
2. Reliability …………… `order: 2`

## Infinite nesting

There is no fixed depth limit. Every `_index.md` can contain siblings and
deeper directories, so you can nest as deep as you like — see the full
[Computer Science](/cs/) demo:

```text
Computer Science
├── System Design & Architecture
│   └── Distributed Systems
│       ├── Messaging
│       │   └── Reliability
│       │       ├── Outbox Pattern
│       │       └── Inbox Pattern
│       ├── EDA
│       └── Consistency
│           └── Distributed Transaction
└── Programming
    ├── Python
    └── C++
```

## Rendering of the menu

Each row is **icon on the left, title on the right**, and branches are
collapsible — collapsed by default, remembering state as you navigate. The
page you are reading is highlighted and marked ★. A “− / +” button collapses
or expands **the whole tree** at once.

> Only the current page’s ancestors are auto-expanded. Everything else stays
> collapsed — perfect for huge note collections.