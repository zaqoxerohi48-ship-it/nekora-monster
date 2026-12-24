# Design and motion system

Use [PRODUCT.md](PRODUCT.md) to decide what each screen must help someone do. The defaults below guide visual decisions. Fill the project copy with approved choices only. Omit unconfirmed fields. Apply technology-specific examples only when the project uses that stack.

## Composition

Build the static layout first. Give the primary task a clear reading order and typographic emphasis. Align each section's heading and content to one shared container and gutter. Set reading widths or columns inside it where needed.

Use typography, hierarchy, balanced whitespace and art direction to give the composition a distinct identity. Use card grids, gradients, large corner radii, decorative badges or familiar hero layouts only when the content and visual direction justify them. Keep copy that helps a decision or action. On landing pages, balance expressive moments with quiet reading sections. For design work choose `impeccable` for UI, `emil-design-eng` for interaction detail, `animate` for motion or `motionsites-web-builder` for cinematic references.

## Tokens, materials and type

- Define semantic roles for surfaces, text, actions, borders, focus and status. Reuse the theme's color, spacing, radius and shadow tokens. Keep literal colors at the token source and synchronize required manifest literals. Pair success, warning and error colors with a label or another visible cue.
- Define overlay order. For glass, specify surface, edge, highlight, transparency and blur, with an opaque fallback. Respect reduced transparency. Check contrast over bright and dark media frames.
- Assign only the font roles the product needs, such as body, heading, display and mono. Register families centrally and use named utilities and the standard type scale. Specify weight, line height and tracking by role. Verify glyph coverage for every supported script, including fallback fonts, brand lettering, natural wrapping and long translated labels. Target at least 4.5:1 text contrast, or 3:1 for large text. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Components, feedback and responsive layout

- Use the project's existing component variants. Give text actions clear labels. Follow the approved visual direction for decoration and hover feedback. Preserve functional icons for controls such as close or zoom. Make inline links distinguishable at rest with a persistent cue such as weight or a surface. Use a conventional link cue wherever accessibility requires it.
- Specify default, hover, pressed, current, focus-visible and disabled states. Keep keyboard focus visible inside clipped containers and hover actions accessible by touch. Meet the 24 by 24 CSS pixel target-size criterion or its applicable exceptions. Allow more room for frequent touch actions. [WCAG target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- Show loading feedback where a real wait occurs. Reserve the final space for a skeleton or poster. Keep an alternative link or retry reachable if a media viewer, embed or route fails. Use plain-language errors and a way back from a missing page. Keep immediately available pages free of blocking preloaders and artificial delays.
- Use fluid widths and existing breakpoints. On narrow or short screens adjust layout, crop, depth and room for controls. Preserve reading order and natural scrolling. Check horizontal overflow and controls covered by fixed layers.

## Motion

- A premium experience can be fully static. Add motion when it clarifies content, advances a story or gives interaction feedback.
- Share timing, easing and stagger for recurring text, media and controls when they serve the same purpose. Use short CSS transitions on specific properties for simple feedback. Use the existing animation library for coordinated sequences. Separate scroll, hover and floating transforms onto different layers if they would compete. Profile expensive blurs and filters and apply `will-change` only for the duration that benefits.
- Enhance native headings and paragraphs in place. Preserve their accessible names, intentional line breaks, link targets and reading order. A reading-text entrance should finish once triggered, even if the visitor stops scrolling. Keep controls and form feedback usable throughout.
- Give a pinned sequence one controlling timeline and animate its children. Measure travel from the rendered layout, refresh on resize and support smooth reversal. Pin only while content fits and the scene needs it. Restore document flow for short viewports, reduced motion and JavaScript-free rendering where supported.
- When using GSAP, scope it to the component. Call `revert()` on its `gsap.matchMedia()` scope at teardown and clean up timelines, ScrollTriggers, listeners, observers, animation frames and pending media work. Respect `prefers-reduced-motion` at first render and when the preference changes. Use the checkpoints in [AGENTS.md](AGENTS.md#acceptance).

### Implementing complex effects

Keep visual composition in the view and substantial GSAP lifecycle or scroll choreography in a hook owned by that component or slice. Keep effect parameters with the timeline that reads them. Unrelated effects can evolve independently. Share a motion preset when multiple interactions use it for the same purpose.

Keep SVG filter markup with the view. Move substantial Canvas and video processing, SVG filter calculations and other media math into local `lib/` modules. Keep simple visual components together. The static layout, reduced-motion behavior, fallbacks and teardown rules above apply to each effect. [Architecture and file organization](AGENTS.md#architecture-and-file-organization)

## Optional cinematic media

| Decision            | Implementation                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Compose and prepare | Plan desktop and mobile crops, text clearance and focal points before generating footage. Verify rights and reliability of external assets. Preserve originals and optimize delivery copies with FFmpeg. Transparent PNG/WebP layers, parallax or CSS 3D may supply all the depth needed. Introduce Three.js only for a genuine 3D requirement.                                |
| Drive by scroll     | When scroll position should control the story, map progress to `video.currentTime` after metadata is ready. Coalesce rapid seeks to the latest target while decoding. Add smoothing only if reversing direction stays responsive.                                                                                                                                              |
| Choose a renderer   | Start with a sized poster and one media source. Show video when its first frame is ready. Add canvas only for a measured rendering need. Match the poster crop and implement cover scaling in canvas to avoid flashes or jumps. If video seeking is inadequate, evaluate an image sequence with a bounded `ImageBitmap` frame cache.                                           |
| Budget and recover  | Choose preload for the actual LCP asset. Measure on target devices before setting resolution, DPR, frame count, cache size, duration or scroll distance. Avoid parallel heavy copies. On failure, reduced motion or constrained devices, keep the static composition usable. Close evicted bitmaps, stop animation loops and release decoders and video resources on teardown. |

## Color themes

[Global styles](src/app/globals.css) define the semantic colors. `next-themes` sets the class on `<html>` and remembers the selection. The toggle switches between light and dark. A saved System preference follows the operating system. Sonner uses the resolved theme and popover colors. Keep the SVG logo's original colors in both themes.

### Sakura Bloom

Light mode uses the `:root` palette and `color-scheme: light`.

### Sakura Ghost

Dark mode is the default on first visit. The `.dark` class sets the palette and `color-scheme: dark`.

### Semantic tokens

| Token                  | Sakura Bloom  | Sakura Ghost   | Use                                          |
| ---------------------- | ------------- | -------------- | -------------------------------------------- |
| `--background`         | `#fff8fa`     | `#151218`      | Page                                         |
| `--foreground`         | `#291f29`     | `#faf1f6`      | Headings and body text                       |
| `--card`               | `#ffffff`     | `#231d27`      | Cards, popovers and sidebar                  |
| `--primary`            | `#a63868`     | `#f5a9c8`      | Primary actions and links                    |
| `--primary-foreground` | `#ffffff`     | `--background` | Text and icons on primary actions            |
| `--secondary`          | `#f2e5eb`     | `#382d3b`      | Secondary actions and accent surfaces        |
| `--muted`              | `--secondary` | `--card`       | Subdued surfaces                             |
| `--muted-foreground`   | `#746370`     | `#b6a6b5`      | Supporting text and placeholders             |
| `--destructive`        | `#b91c1c`     | `#f87171`      | Error messages and destructive actions       |
| `--border`             | `#e8d8e1`     | `#382d3b`      | Decorative dividers                          |
| `--input`              | `#9c8293`     | `#79647c`      | Control boundaries on page and card surfaces |
| `--ring`               | `--primary`   | `--primary`    | Keyboard focus                               |
| `--chart-1`            | `#a63868`     | `#f5a9c8`      | Series 1                                     |
| `--chart-2`            | `#7654a3`     | `#b6a0e8`      | Series 2                                     |
| `--chart-3`            | `#357b78`     | `#80c5bb`      | Series 3                                     |
| `--chart-4`            | `#a36a28`     | `#e4bb80`      | Series 4                                     |
| `--chart-5`            | `#6277a3`     | `#91acdc`      | Series 5                                     |

Pair each surface with its matching foreground utility, such as `bg-primary text-primary-foreground`. Card, popover, secondary and accent foregrounds use `--foreground`. Popovers use `--card` and accents use `--secondary`. Sidebar tokens mirror the card, foreground, primary, accent, border and ring roles.

Keep focus rings opaque. On secondary or accent surfaces, use `border-muted-foreground` for essential control boundaries because `border-input` falls below 3:1 there.

## Starter defaults

Keep the English Next.js starter page and its assets. Use shadcn Base Nova and Lucide.

Load both fonts through `next/font/google` with Latin, extended Latin and Cyrillic subsets. Use Playfair Display (`font-heading`, regular and italic) for `h1` through `h6` and Onest (`font-sans`) for all other text, including controls and code.
