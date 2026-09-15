---
title: Shortcodes
icon: streamline/bracket
order: 4
id: guide-shortcodes
---

Shortcodes give you extra features beyond plain Markdown. This page documents
the theme's built-in ones.

# Colors

Text color and background color are supported in two forms: **named
constants** (from `data/colors.yaml`) and **raw hex codes**.

## Text color

Wrap text in the `color` shortcode:

```text
{{</* color "accent" >}}this text is vibrant blue{{< /color */>}}
{{</* color "#ff00aa" >}}this text is hot pink{{< /color */>}}
```

- {{< color "accent" >}}this text is vibrant blue{{< /color >}}
- {{< color "#ff00aa" >}}this text is hot pink{{< /color >}}

## Background color

The `bg` shortcode paints the background of the wrapped text:

```text
{{</* bg "success" >}}all green{{< /bg */>}}
{{</* bg "#14263a" >}}hex dark blue chip{{< /bg */>}}
```

- {{< bg "success" >}}all green{{< /bg >}}
- {{< bg "#14263a" >}}hex dark blue chip{{< /bg >}}

## Color chip

Use the `chip` shortcode to create color chips:

```text
{{</* chip "warning" */>}}
{{</* chip "#ff00aa" */>}}
```

- {{< chip "warning" >}}
- {{< chip "#ff00aa" >}}

Click any chip to copy its hex value.

## Named palette

Define constants once in `data/colors.yaml`, reuse everywhere. Every constant
also becomes a CSS custom property `--color-<name>`.

```yaml
# data/colors.yaml (excerpt)
primary:  '#00B5FF'
accent:   '#33C4FF'
surface:  '#0F111C'
```

On this site the whole reachable palette is:

{{< chip "primary" >}} {{< chip "accent" >}} {{< chip "surface" >}} {{< chip "elevated" >}} {{< chip "text" >}} {{< chip "muted" >}} {{< chip "success" >}} {{< chip "warning" >}} {{< chip "danger" >}} {{< chip "info" >}} {{< chip "featured" >}} {{< chip "hover" >}}

# Icons

`{{</* icon "name" */>}}` renders an icon inline. Sources in priority order:

1. An SVG partial → `layouts/partials/icons/<name>.html`
2. A raw SVG string (passed through)
3. An emoji / text literal

```text
{{</* icon "terminal" */>}} run a command
```

For example, this line renders an icon partial named `terminal`:
{{< icon "terminal" >}} and here it is.

This site ships a few icon partials:

- {{< icon "doc" >}} `doc`
- {{< icon "terminal" >}} `terminal`
- {{< icon "streamline/home" >}} `streamline/home`
- {{< icon "streamline/manual-book" >}} `streamline/manual-book`
- {{< icon "streamline/bracket" >}} `streamline/bracket`
- {{< icon "streamline/layers" >}} `streamline/layers`
- {{< icon "streamline/link-chain" >}} `streamline/link-chain`

but you can drop your own into `layouts/partials/icons/`.

# UUID links

`{{</* ref-uuid "uuid" /*/>}}` links to a page by its stable `id` (front
matter), so moving the file won't break the link. See
[Links & images](guide-links-images) for the full write-up.

{{< ref-uuid "guide-getting-started" />}}

# All shortcodes at a glance

| Shortcode        | Description                                         |
| ---------------- | --------------------------------------------------- |
| `color`          | Inline text color (named or hex)                    |
| `bg`             | Inline background color (named or hex)              |
| `chip`           | Click-to-copy color swatch                          |
| `icon`           | Inline icon from a partial / SVG / emoji            |
| `ref-uuid`       | Link to a page by its front-matter `id`             |
| `<img>` / `![…]` | Images (see [Links & images](guide-links-images))   |

> A reminder: to *show* shortcode syntax in your notes (like the code block
> above) you escape the braces so Hugo doesn't run it — use
> `{{</*/* icon "x" */*/>}}` instead of a raw `{{</* icon "x" */>}}`.
