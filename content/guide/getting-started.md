---
title: Getting Started
order: 1
id: guide-getting-started
---

# The one-minute recipe

1. Create a Markdown file inside `content/`.

   - A regular file is a **leaf page** → `content/guide/structure.md`
   - A `_index.md` inside a directory is the page for that **section** and
     its children appear nested under it in the menu.

2. Give it front matter:

   ```yaml
   ---
   title: Getting Started
   icon: doc
   order: 1
   id: guide-getting-started
   ---
   ```

   `title` is shown in the menu and as the page title. `order` positions it
   among its siblings. `icon` picks a little image next to the title in the
   menu. `id` lets other pages link to it by a **stable UUID** (see
   [Links & images](guide-links-images)).

3. Build and preview:

   ```sh
   hugo server -D
   ```

   Open <http://localhost:1313/>. Live reload is on — save a file and watch
   the browser update.

# What happens next

- The page appears in the **left menu** automatically — no config to touch.
- On screens where the sidebars are hidden, use the hamburger buttons in the
  header to slide them in.
- The page title is shown as a big heading on top of the content. To hide it
  (e.g. on a landing page), set `hide_title: true` in front matter.

# Useful front matter

| Field              | Meaning                                               | Example                       |
| ------------------ | ----------------------------------------------------- | ----------------------------- |
| `title`            | Display title (menu + heading)                        | `title: Layouts`              |
| `order`            | Sort position among siblings                          | `order: 5`                    |
| `icon`             | Menu icon: SVG partial, `static/img/…` file, or emoji | `icon: doc`                   |
| `id`               | Stable link UUID (optional)                           | `id: gs-01`                   |
| `description`      | Lead paragraph under the title                        | `description: A quick start.` |
| `toc: false`       | Hide the right-hand table of contents                 | `toc: false`                  |
| `hide_title: true` | Don't render the heading (custom home pages)          | `hide_title: true`            |
