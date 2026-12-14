---
title: Home
icon: streamline/home
order: 1
id: home
hide_title: true
---

# LazyDocs

This is my knowledge repository.

Anything I learn about computer science will be documented here.

To get started, use the **left sidebar** to navigate documents, the **right sidebar**
for the table of contents of the current page, or {{<ref-uuid "guide" />}} to see how
this site works and its features.

# Structure at a glance

The documents live in `content/`. Each directory holds a `_index.md`
(its own page) plus sibling `.md` files, and it can contain deeper
directories that nest further:

```text
content
├── _index.md                     ← this page (home)
├── guide/                        ← usage documentation
│   ├── _index.md
│   ├── structure.md              ← ordering & nesting (page is a menu item)
│   └── …
└── system-design-architecture/   ← System Design & Architecture (deep nesting)
    ├── _index.md
    ├── how-to
    │   ├── delivery-framework.md
    │   └── _index.md
    └── …
```

Read the [structure guide](guide-structure) for the exact rules.
