---
title: Markdown
icon: streamline/bracket
order: 3
id: guide-markdown
---

Everything you already know about Markdown renders with a clean, dark
stylesheet. This page demonstrates every supported construct.

# Headings & anchors

All headings are linkable (GitHub-style). Hover a heading and click the link
symbol to copy its URL.

## Table of contents

The right sidebar lists the `h1`, `h2` and `h3` headings — that list is the
**Table of Contents** you should see on this very page. Headings get URLs like
`#headings--anchors`.

# Text styles

Normal text, **bold**, *italic*, ~~strikethrough~~, `inline code`,
a<sub>subscript</sub> and b<sup>superscript</sup>.

> A blockquote. Use it to highlight an aside, a warning or a summary.
>
> It even supports *nested* content.

# Lists

Unordered:

- First
- Second
  - Nested a
  - Nested b
- Third

Ordered:

1. Open the editor
2. Write the notes
3. Order them with `order`
   1. Nest directories deeper and deeper
   2. Collapse branches from the menu
4. Ship

# Links

Regular [links to relative pages](/guide/markdown/) and external
[links to https://gohugo.io](https://gohugo.io) both work.

For links that survive file renames, see the [UUID links](guide-links-images).

# Tables

| Feature             | Status | Notes                |
| ------------------- | :----: | -------------------- |
| Ordered lists       |   ✅   | `order` front matter |
| Nesting             |   ✅   | unlimited depth      |
| Syntax highlighting |   ✅   | Chroma, dark palette |
| Color constants     |   ✅   | `data/colors.yaml`   |
| Headings anchors    |   ✅   | GitHub style         |

# Inline code & code blocks

`inline code` uses a subtle dark chip. Code blocks are highlighted with a
custom Chroma palette (dark, low-glare colors). A **Copy** button appears on
hover.

```go
package main

import "fmt"

func main() {
    // A tiny Go example
    fmt.Println("hello, hugo")
}
```

Fenced blocks take a language tag — many are available (`go`, `python`,
`yaml`, `bash`, `json`, ...). When you omit the tag it's auto-detected:

```
print("Hello, world!")
```

# Horizontal rules & micro-typography

Paragraphs, emoji like 🚀 or 📘, and inline spans are all part of the typography.

---

That horizontal rule above was `---`.

# Tables inside lists — nested markup

Everything can nest: this list item contains a small table.

-   | a   | b   |
    | --- | --- |
    | 1   | 2   |

-   | x   | y   |
    | --- | --- |
    | 3   | 4   |

# Footnotes? Not built-in

This site disables the taxonomy kinds and other unneeded extras; footnotes
are not part of the core feature set. If you need them, Hugo can enable the
Goldmark footnote extension with a small config change.
