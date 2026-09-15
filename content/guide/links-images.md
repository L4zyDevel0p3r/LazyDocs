---
title: Links & Images
icon: streamline/link-chain
order: 5
id: guide-links-images
---

# Links (the short version)

| Syntax                            | Result                                                   |
| --------------------------------- | -------------------------------------------------------- |
| `[text](/path/to/page/)`          | Normal relative link — breaks if the file moves.         |
| `[text](id-1234)`                 | **UUID link** — resolves by page `id`, survives renames. |
| `{{</* ref-uuid "id-1234" /*/>}}` | UUID link whose title comes from the target page.        |

# UUID links — stable against moves

Links between your pages are normally doomed the moment you rename a folder.
The `id` system fixes that.

1. Give a page a stable `id`:

   ```yaml
   ---
   title: Links & Images
   id: guide-links-images
   ---
   ```

2. Reference it from anywhere, in Markdown:

   ```text
   Full write-up: [read Links & images](guide-links-images)
   ```

   or with a shortcode that auto-fills the title:

   ```text
   See also {{</* ref-uuid "guide-links-images" /*/>}}
   ```

   {{< ref-uuid "guide-links-images" />}} is what that shortcode renders here.

Because the lookup is by `id` and not by path, you can move
`content/guide/links-images.md` to a completely different folder and every link
keeps working.

> If an `id` isn't found, the reference renders in red with a ⚠ marker so the
> breakage is obvious — not a dead link to hunt for.
>
> {{< ref-uuid "a-non-existent-id" />}}

# Images

Images are embedded with normal Markdown. Drop them in **static/** (or
**assets/** for the image pipeline).

```text
![alt text](/img/sample-icon.png)
```

- SVG, PNG, JPG, WEBP and GIF all render.
- Images are centered, rounded, and scale down to fit the content column.

![A sample icon](/img/sample-icon.png)

> Tip: to show *literal* shortcode syntax inside a code block, escape the
> braces as `{{</*/* */*/>}}` (as done above). Otherwise Hugo runs the shortcode.
