---
title: Home
icon: streamline/home
order: 1
id: home
hide_title: true
---

# LazyDocs

A dark, modern **Hugo** site for your notes and documents — with an
auto-generated, nested, orderable document menu.

Use the **left sidebar** to navigate your documents, the **right sidebar**
for the table of contents of the current page. Everything below documents
how this site works and shows off every feature.

## What you'll find

| Section                  | What it covers                                                   |
| ------------------------ | ---------------------------------------------------------------- |
| [Guide](/guide/)         | Writing pages, ordering, nesting, and every content feature      |
| [Computer Science](/cs/) | A deep, nested tree demonstrating **indefinite parent→children** |
| [Examples](/examples/)   | Markdown + syntax highlighting + image embedding demos           |

> Tip: every heading on this site is linkable — hover a heading and click the
> link icon that appears.

## Structure at a glance

The documents live in `content/`. Each directory holds a `_index.md`
(its own page) plus sibling `.md` files, and it can contain deeper
directories that nest further:

```text
content
├── _index.md            ← this page (home, not shown in the menu)
├── guide/               ← usage documentation
│   ├── _index.md
│   ├── structure.md     ← ordering & nesting (page is a menu item)
│   └── …
├── cs/                  ← Computer Science (deep nesting demo)
│   ├── _index.md
│   └── …
└── examples/            ← feature showcase
    └── …
```

Read the [structure guide](/guide/structure/) for the exact rules.