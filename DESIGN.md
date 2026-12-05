# trace-ui — Design System

> Warm paper, dark ink, espresso and caramel browns, pastel categories.
> Serif headlines over a soft rounded sans. Quiet surfaces and tactile controls
> that lift on hover and settle on press.

This document is the source of truth for trace-ui's look **and** for how it is built.
Agents working on GitHub issues should read §0, §2, §3 and §8 in full, then the
section for their component in §4.

Visual references:
- Claude Design canvas *trace-ui Components*, artboard **Option B · Sentient + Chillax** (chosen look) and **Catalogue** (component inventory and props).
- The tool directory at jellykit.site, which inspired the system. We borrow its structure, rhythm and interaction model. We copy none of its brand, logo, name or illustrations.

---

## 0. Stack and dependency policy

| Decision | Choice |
|---|---|
| UI | React 18, function components only |
| Styling | **Plain CSS**: one `tokens.css`, one `base.css`, one `.css` file per component. **No Tailwind, PostCSS, CSS-in-JS or CSS Modules.** |
| Runtime dependencies | `react`, `react-dom`. **Nothing else.** |
| Dev dependencies | `vite`, `@vitejs/plugin-react`. Nothing else without an issue that justifies it. |
| Fonts | Sentient and Chillax from Fontshare (see §2.6). Not committed to the repo. |
| Class names | Small local `cx()` helper in `src/lib/cx.js`, not `clsx` |
| Icons | Inline SVG components in `src/icons/`, not an icon package |
| Theming | CSS custom properties; dark mode = `.dark` class on `<html>` |

Removed from the current repo: `tailwindcss`, `postcss`, `autoprefixer`, `postcss.config.js`,
`tailwind.config.js` and `design.json`. The build tools move from `dependencies` to `devDependencies`.

---

## 1. Principles

1. **Paper, not screen.** Backgrounds are warm off-whites (light) or warm near-blacks (dark).
   Never pure `#fff` or `#000` for large surfaces, and never cool greys.
2. **Browns lead.** Espresso (dark brown) carries primary actions and selected states.
   Caramel and latte (light browns) carry warmth. Ink carries text.
3. **Pastels categorise.** Each content group gets one pastel (`--cat`). It shows up in icon tiles, hero
   tints and small badges, never as body text or large saturated fills. **There is no yellow.**
4. **Serif voice, sans hands.** Headlines are Sentient at medium weight. Everything you read or
   click (body, labels, buttons) is Chillax.
5. **Tactile, smooth motion.** Objects lift 1px on hover and settle on press. Colours, borders and
   shadows always ease. Nothing snaps, except for people who ask for reduced motion.
6. **Hairline structure.** Borders are 1px, low-alpha ink (`--edge`). Depth comes from soft,
   warm-tinted shadows.

---

## 2. Tokens

All tokens live in `src/styles/tokens.css` on `:root`, overridden under `.dark`.
Component CSS uses tokens only. **No hex values in component CSS or JSX.** The single
exception is `#111` as text on a pastel fill (exposed as `--on-cat`).

### 2.1 Surfaces

| Token         | Light     | Dark      | Use                                      |
|---------------|-----------|-----------|------------------------------------------|
| `--paper`     | `#f7f5f0` | `#161513` | Page background                          |
| `--paper-2`   | `#f2efe8` | `#121110` | Sidebar, recessed areas                  |
| `--surface`   | `#fdfcf9` | `#1e1d1b` | Cards, top bar, raised panels            |
| `--surface-2` | `#efebe3` | `#272523` | Wells, segmented tracks, code blocks     |
| `--field`     | `#ffffff` | `#1a1917` | Inputs, selects, text areas              |

### 2.2 Ink (text)

| Token     | Light     | Dark      | Use                                  |
|-----------|-----------|-----------|--------------------------------------|
| `--ink`   | `#2a2723` | `#e6e2da` | Primary text                         |
| `--ink-2` | `#4d4943` | `#c2bdb3` | Lead text, secondary text            |
| `--ink-3` | `#6e6a62` | `#9a958b` | Labels, meta, captions               |
| `--ink-4` | `#9e998f` | `#6f6a62` | Placeholders, counts, disabled       |
| `--ink-rgb` | `42 39 35` | `230 226 218` | For `rgb(var(--ink-rgb) / α)` |

### 2.3 Browns (accents)

| Token          | Light     | Dark      | Use                                                    |
|----------------|-----------|-----------|--------------------------------------------------------|
| `--espresso`   | `#4a3426` | `#e3c9ac` | Primary buttons, selected chips, neutral badges, switch on |
| `--on-espresso`| `#fbf6ef` | `#1e1611` | Text and icons on espresso                             |
| `--caramel`    | `#b08463` | `#c39a74` | Warm call-to-action buttons, logo tile                 |
| `--latte`      | `#e0c7aa` | `#a88a6c` | Default `--cat`, text selection                        |
| `--accent`     | `#8a5a3b` | `#d6ad86` | Links and the focus outline                            |

In dark mode espresso flips to a light latte with dark text, so primary actions stay the
highest-contrast element on the page.

### 2.4 Lines, states, status

| Token           | Light       | Dark        | Use                              |
|-----------------|-------------|-------------|----------------------------------|
| `--edge`        | `#2a272321` | `#ffffff17` | Default 1px border               |
| `--edge-strong` | `#2a27233d` | `#ffffff33` | Hovered or emphasised borders    |
| `--line-soft`   | `#2a272314` | `#ffffff0f` | Dividers inside cards and lists  |
| `--hover`       | `#2a27230a` | `#ffffff0b` | Hover wash on rows, ghost buttons |
| `--active`      | `#1111111a` | `#f5f2ea1f` | Pressed wash                     |
| `--success`     | `#12804a`   | `#5fd99a`   | Status dot and text              |
| `--warning`     | `#9a6500`   | `#f2c14e`   | Status dot and text              |
| `--danger`      | `#d4291b`   | `#ff7a6e`   | Errors, destructive chips        |

### 2.5 Pastels (category colours)

| Token        | Light     | Dark      |
|--------------|-----------|-----------|
| `--apricot`  | `#f4c79a` | `#cfa074` |
| `--coral`    | `#f3b1a8` | `#d08f86` |
| `--rose`     | `#f1b3cb` | `#c98ca6` |
| `--lavender` | `#d2c9f0` | `#a99fcb` |
| `--blue`     | `#a9b5ef` | `#7f8fd0` |
| `--cyan`     | `#a8dde3` | `#83b9bf` |
| `--mint`     | `#aee3c6` | `#86bfa1` |
| `--acid`     | `#d6ecaa` | `#a9c27f` |

- `--cat` defaults to `var(--latte)`. Override per scope: `[data-cat="pdf"] { --cat: var(--coral); }`.
- `--on-cat: #111` is the text and icon colour on any pastel or caramel/latte fill, in both themes.
- Large tinted areas use `color-mix(in srgb, var(--cat) 34%, var(--surface))`. Never fill a large area with raw `--cat`.
- `::selection { background: var(--latte); color: #111; }`

### 2.6 Typography

```css
--font-display: "Sentient", Georgia, "Times New Roman", serif;
--font-sans:    "Chillax", "Helvetica Neue", Arial, system-ui, sans-serif;
--font-mono:    ui-monospace, "SF Mono", SFMono-Regular, "JetBrains Mono", Menlo, Consolas, monospace;
```

**Loading.** The demo's `index.html` loads both from the Fontshare CSS API:

```html
<link rel="preconnect" href="https://api.fontshare.com" crossorigin>
<link rel="stylesheet"
      href="https://api.fontshare.com/v2/css?f[]=sentient@400,401,500&f[]=chillax@400,500,600,700&display=swap">
```

The library itself only names the families in `tokens.css`; apps choose how to load them.
Font files are **not** committed. The ITF Free Font License allows self-hosting for your own
sites but not redistributing the files to others, and a repo can become public.

**Scale**

| Role            | Family   | Size (mobile → md) | Line height | Weight | Tracking  | Colour    |
|-----------------|----------|--------------------|-------------|--------|-----------|-----------|
| Display (h1)    | Sentient | 52 → 84px          | 0.95        | 500    | -0.025em  | `--ink`   |
| Section (h2)    | Sentient | 24 → 28px          | 1           | 500    | -0.025em  | `--ink`   |
| Card title (h3) | Sentient | 21px               | 1.05        | 500    | -0.02em   | `--ink`   |
| Lead            | Chillax  | 18 → 20px          | 1.4         | 450    | normal    | `--ink-2` |
| Body            | Chillax  | 15px               | 1.5         | 400    | normal    | `--ink`   |
| Control         | Chillax  | 14px               | 1.3         | 600    | normal    | context   |
| Label           | Chillax  | 12.5px             | 1.4         | 600    | normal    | `--ink-3` |
| Mono micro      | Mono     | 9–11px             | 1.4         | 900    | normal    | context   |

Rules:
- Sentient is for headings only, at weight 500. You may set **one** word of a hero headline in
  Sentient italic 400 for emphasis (e.g. "Business *tools*"). Never colour it.
- Chillax weights used: 400, 450, 500, 600, 700. Body text never goes above 500.
- Labels are sentence case, never uppercase.
- Mono is for data inside previews (amounts, IDs, keycaps). Counts use `tabular-nums`.

### 2.7 Radius

| Token      | Value  | Use                                               |
|------------|--------|---------------------------------------------------|
| `--r-xs`   | 4px    | Nav items, nested mini cards, mono tags           |
| `--r-kbd`  | 3px    | Keycaps                                           |
| `--r-icon` | 5px    | Icon tiles                                        |
| `--r-sm`   | 6px    | Badges, small swatches                            |
| `--r`      | 10px   | Buttons, chips, fields, segmented track           |
| `--r-lg`   | 14px   | Cards, hero, accordion container, popovers        |
| `--r-full` | 9999px | Status dots, switch, skeleton bars                |

### 2.8 Elevation

```css
/* light */
--sh-sm: 0 1px 2px #2a27230f;
--sh:    0 1px 2px #2a27230d, 0 4px 14px #2a27230f;
--sh-lg: 0 2px 4px #2a27230d, 0 12px 28px #2a272314;
--sh-xl: 0 4px 8px #2a27230f, 0 20px 44px #2a27231a;
/* dark */
--sh-sm: 0 1px 2px #0000004d;
--sh:    0 1px 2px #00000040, 0 6px 18px #00000047;
--sh-lg: 0 2px 6px #0000004d, 0 14px 32px #00000059;
--sh-xl: 0 4px 10px #00000052, 0 22px 48px #00000066;
```

| Element                  | Resting  | Hover    | Pressed  |
|--------------------------|----------|----------|----------|
| Button, chip, list row   | `--sh-sm`| `--sh`   | `--sh-sm`|
| Card                     | `--sh`   | `--sh-lg`| `--sh-sm`|
| Feature card             | `--sh`   | `--sh-xl`| `--sh-sm`|

Keycaps, and only keycaps, use a hard offset shadow: `1.5px 1.5px 0 rgba(0,0,0,.35)`.

### 2.9 Borders

`--bw: 1px` everywhere. Icon tiles use `2px solid var(--edge)` for a sticker-like outline.

### 2.10 Motion

```css
--ease:      cubic-bezier(.2, .8, .2, 1);
--dur-fast:  140ms;  /* hover lift, press, shadow */
--dur:       180ms;  /* chevrons, small state changes */
--dur-slow:  240ms;  /* colour, border, theme switch, accordion height */
```

`base.css` gives every element inside the app root a default transition:

```css
.tu-root, .tu-root * {
  transition:
    background-color var(--dur-slow) var(--ease),
    border-color     var(--dur-slow) var(--ease),
    color            var(--dur-slow) var(--ease),
    box-shadow       var(--dur-fast) var(--ease),
    transform        var(--dur-fast) var(--ease),
    opacity          var(--dur)      var(--ease);
}
@media (prefers-reduced-motion: reduce) {
  .tu-root, .tu-root * { transition: none !important; }
}
```

- Switching theme fades all colours. It must never flash.
- Accordion panels animate height with `grid-template-rows: 0fr → 1fr` (no JS measuring).
- The switch knob moves with `transform: translateX()`, never by changing `justify-content`.
- Never animate `width`, `height`, `top` or `left`.

### 2.11 Texture

Preview wells use a faint diagonal hatch:

```css
.tu-stripes {
  background-image: repeating-linear-gradient(-45deg,
    transparent 0 8px, rgb(127 100 80 / .09) 8px 9px);
}
```

---

## 3. Interaction model

```css
.tu-press:hover  { transform: translateY(-1px); box-shadow: var(--sh-lg); }
.tu-press:active { transform: translateY(0);    box-shadow: var(--sh-sm); }
.tu-press--lg:hover { box-shadow: var(--sh-xl); }
@media (prefers-reduced-motion: reduce) { .tu-press:hover { transform: none; } }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
```

- Anything that looks like an object (card, list row, button, chip) uses `.tu-press`.
- Text links, nav items and ghost buttons use a `--hover` background wash instead.
- Disabled: `opacity: .4; cursor: not-allowed;` and no lift.
- Never remove focus outlines.

---

## 4. Components

Each component lives in `src/components/<Name>/` (see §8). Props listed here are the public API.
Every component also forwards `className`, `ref` and any other props (`...rest`) to its root element.

### 4.1 Button · *shipped, needs refit*

Root `<button class="tu-button" data-variant data-size>`.
Base: `inline-flex`, gap 8, radius `--r`, `1px` border, Chillax 14/600, `.tu-press`.

| Variant     | Background   | Text            | Border       | Resting shadow |
|-------------|--------------|-----------------|--------------|----------------|
| `primary`   | `--espresso` | `--on-espresso` | `--espresso` | `--sh-sm`      |
| `secondary` | `--surface`  | `--ink`         | `--edge`     | `--sh-sm`      |
| `ghost`     | transparent  | `--ink`         | transparent  | none; hover `--hover`, no lift |
| `cat`       | `--caramel`  | `--on-cat`      | `--edge`     | `--sh-sm`      |

Sizes: `sm` 32px / 13px, `md` 38px / 14px (default), `lg` 46px / 15px / 700.

| Prop        | Type                                        | Default       |
|-------------|---------------------------------------------|---------------|
| `variant`   | `'primary' \| 'secondary' \| 'ghost' \| 'cat'` | `'secondary'` |
| `size`      | `'sm' \| 'md' \| 'lg'`                      | `'md'`        |
| `type`      | `'button' \| 'submit' \| 'reset'`           | `'button'`    |
| `disabled`  | `boolean`                                   | `false`       |

The current `outline` maps to `secondary` and `solid` maps to `primary`.

### 4.2 Card · *shipped, needs refit*

Root `<div class="tu-card" data-variant>`, `--surface`, `1px --edge`, radius `--r-lg`, shadow `--sh`, `overflow: hidden`.

| Variant   | Look                                                          |
|-----------|---------------------------------------------------------------|
| `default` | As above                                                      |
| `flat`    | No shadow                                                     |
| `accent`  | Background `--cat`, text `#111`; nested cards get `#fffdf8` (dark: `#181818`) |
| `ink`     | Background `--espresso`, text `--on-espresso`. One per view at most. |

| Prop          | Type                                    | Default     |
|---------------|-----------------------------------------|-------------|
| `variant`     | `'default' \| 'flat' \| 'accent' \| 'ink'` | `'default'` |
| `interactive` | `boolean` (adds `.tu-press`)            | `false`     |
| `as`          | `'div' \| 'a' \| 'article' \| 'button'` | `'div'`     |

Parts kept: `CardHeader`, `CardTitle` (Sentient 21/500), `CardDescription` (14 `--ink-3`), `CardContent`,
`CardFooter` (top border `--line-soft`). New optional parts for the feature-card anatomy:
- `CardMeta`: a row with `px 16 py 10`, bottom border, a `Label` at each end.
- `CardPreview`: `min-height 150`, `p 24`, `.tu-stripes` over the `--cat` tint, bottom border.

### 4.3 Label · *planned*

`<span class="tu-label">`: Chillax 12.5/600, `--ink-3`, sentence case. Used for eyebrows, breadcrumbs and meta.

| Prop | Type                          | Default  |
|------|-------------------------------|----------|
| `as` | `'span' \| 'p' \| 'label' \| 'div'` | `'span'` |

### 4.4 Kbd · *planned*

Renders one `<kbd class="tu-kbd">` per key. Mono 10.5/700, height 16, `px 4`, radius 3,
`--surface` background, `1px --edge`, hard offset shadow, 4px gap between caps.

| Prop   | Type       | Default |
|--------|------------|---------|
| `keys` | `string[]` | —       |

### 4.5 Badge · *planned*

Non-interactive. Height 24, `px 8`, radius `--r-sm`, Chillax 12/600.

| Tone      | Look                                                       |
|-----------|------------------------------------------------------------|
| `neutral` | `--espresso` background, `--on-espresso` text              |
| `status`  | Transparent, `--ink-2` text, 6px dot in the `status` colour |
| `pastel`  | `var(--<color>)` background, `#111` text, `1px --edge`      |

| Prop     | Type                                     | Default     |
|----------|------------------------------------------|-------------|
| `tone`   | `'neutral' \| 'status' \| 'pastel'`      | `'neutral'` |
| `status` | `'success' \| 'warning' \| 'danger'`     | `'success'` |
| `color`  | pastel token name, e.g. `'mint'`         | `'mint'`    |

### 4.6 Chip · *planned*

Interactive filter pill. `<button class="tu-chip" aria-pressed>`: min-height 30, `px 11 py 2`,
radius `--r`, Chillax 12.5/600, `--surface`, `1px --edge`, `.tu-press`.
Selected: `--espresso` background, `--on-espresso` text. `tone="danger"`: `--danger` border and text.

| Prop       | Type                     | Default     |
|------------|--------------------------|-------------|
| `selected` | `boolean`                | `false`     |
| `tone`     | `'default' \| 'danger'`  | `'default'` |
| `onClick`  | `() => void`             | —           |

### 4.7 IconTile · *planned*

Square, radius 5 (4 at size 20), `2px solid --edge`, background = colour token, icon `#111`, icon 16px
stroke 2. The main carrier of category identity. Decorative unless `label` is given.

| Prop    | Type                                         | Default |
|---------|----------------------------------------------|---------|
| `icon`  | `ReactNode`                                  | —       |
| `color` | pastel or brown token name, or `'cat'`       | `'cat'` |
| `size`  | `20 \| 32`                                   | `32`    |
| `label` | `string` (adds `role="img"` and `aria-label`) | —       |

### 4.8 Input and Textarea · *planned*

Field wrapper: `<label class="tu-field">` with label text (`Label` style), control, then hint or error.
Control: height 38 (Textarea: auto, `rows` 3, `py 10`), `px 12`, radius `--r`, `--field`, `1px --edge`,
Chillax 14.5/500, placeholder `--ink-4`. Hover: `--edge-strong`. Error: border and message `--danger`,
`aria-invalid` and `aria-describedby` set. Focus uses the global outline.

| Prop       | Type                                     | Default |
|------------|------------------------------------------|---------|
| `label`    | `string`                                 | —       |
| `hint`     | `string`                                 | —       |
| `error`    | `string`                                 | —       |
| `required` | `boolean` (adds a `--danger` asterisk)   | `false` |
| `...props` | native input or textarea attributes      | —       |

### 4.9 Select · *planned*

Native `<select>` styled like Input, with a custom chevron drawn by an inline SVG background
(token-coloured via `currentColor` mask or a sibling SVG). Same `label`, `hint`, `error`, `required` props.

| Prop      | Type                                              | Default |
|-----------|---------------------------------------------------|---------|
| `options` | `(string \| { value, label })[]`                  | —       |
| `value` / `onChange` | controlled like a native select       | —       |

### 4.10 Switch · *planned*

`<button role="switch" aria-checked class="tu-switch">`: 40×24, radius full, `1px --edge`.
Track off `--surface-2`, on `--espresso`. Knob 18px `--surface` with `--sh-sm`, moves by `translateX(16px)`.
Always paired with a visible label or `aria-label`.

| Prop       | Type                     | Default |
|------------|--------------------------|---------|
| `checked`  | `boolean`                | `false` |
| `onChange` | `(checked) => void`      | —       |
| `label`    | `string`                 | —       |
| `disabled` | `boolean`                | `false` |

### 4.11 SearchTrigger · *planned*

A button that looks like a field: height 38, radius `--r`, `--field`, `1px --edge`, search icon
(`--ink-3`), placeholder text 13.5/600 `--ink-3`, `Kbd` right-aligned. Calls `onOpen` on click and
on the shortcut (default ⌘K / Ctrl+K). The shortcut listener is added only while mounted.

| Prop          | Type          | Default               |
|---------------|---------------|-----------------------|
| `placeholder` | `string`      | `'Search everything'` |
| `shortcut`    | `string[]`    | `['⌘', 'K']`          |
| `onOpen`      | `() => void`  | —                     |

### 4.12 Segmented · *planned (replaces tabs)*

`role="radiogroup"`; each option a `role="radio"` button. Track `--surface-2`, radius `--r`, `p 2`, `1px --edge`.
Option height 30, `px 12`, 12.5/600. Selected: `--surface`, `--sh-sm`, `--ink`; others `--ink-3`.
Arrow keys move the selection (roving `tabIndex`).

| Prop       | Type                                | Default |
|------------|-------------------------------------|---------|
| `options`  | `(string \| { value, label })[]`    | —       |
| `value`    | `string`                            | —       |
| `onChange` | `(value) => void`                   | —       |
| `label`    | `string` (`aria-label` of the group) | —      |

### 4.13 Accordion · *planned*

Two variants:
- `contained`: rows inside one card; rows divided by `--line-soft`; trigger min-height 52, `px 16`,
  title 15/600, optional `meta` label right, chevron rotates 180°. Open row gets the `--hover` wash.
- `separate`: each item is its own `.tu-press` card (radius `--r-lg`, `--sh-sm`) with an optional
  `IconTile` and a +/− toggle in a 24px `--surface-2` square.

Panel height animates via `grid-template-rows: 0fr → 1fr` plus opacity, at `--dur-slow`.
Triggers are `<button aria-expanded aria-controls>`; panels are `role="region" aria-labelledby`.

| Prop          | Type                                         | Default       |
|---------------|----------------------------------------------|---------------|
| `items`       | `{ id, title, meta?, icon?, content }[]`     | —             |
| `type`        | `'single' \| 'multiple'`                     | `'single'`    |
| `defaultOpen` | `string[]`                                   | `[]`          |
| `variant`     | `'contained' \| 'separate'`                  | `'contained'` |
| `onChange`    | `(openIds) => void`                          | —             |

### 4.14 ConfigForm · *planned*

Renders a form from a field config array, using only trace-ui parts.

| Field `type`                  | Renders with |
|-------------------------------|--------------|
| `text`, `email`, `number`, `password` | Input |
| `textarea`                    | Textarea     |
| `select`                      | Select       |
| `segmented`                   | Segmented    |
| `switch`                      | Switch       |

Layout: two-column grid, gap `14px 12px`. `width: 'half'` takes one column, `'full'` (default) both.
Actions row: top border `--line-soft`, primary submit Button, ghost Reset, status text with dot.
Validation: `required`, `min`/`max` (numbers), `type: 'email'`, and a custom `validate(value, values)`.
Errors appear after the first submit, then update live. On a valid submit, `onSubmit(values)` is called.

| Prop / field key  | Type                                              | Default    |
|-------------------|---------------------------------------------------|------------|
| `fields`          | `FieldConfig[]`                                   | —          |
| `initialValues`   | `Record<string, unknown>`                         | `{}`       |
| `onSubmit`        | `(values) => void`                                | —          |
| `submitLabel`     | `string`                                          | `'Submit'` |
| `field.name`      | `string` (unique key in `values`)                 | —          |
| `field.type`      | see table above                                   | —          |
| `field.label` / `hint` | `string`                                     | —          |
| `field.width`     | `'full' \| 'half'`                                | `'full'`   |
| `field.required`  | `boolean`                                         | `false`    |
| `field.min` / `max` | `number`                                        | —          |
| `field.options`   | for `select` and `segmented`                      | —          |
| `field.validate`  | `(value, values) => string \| undefined`          | —          |

### 4.15 Sidebar, SidebarItem, TopBar · *planned*

- **Sidebar**: width 248, `--paper-2`, `p 16`. Group label = `Label` (`px 8`, `mt 12 mb 4`). Footer slot pinned to the bottom (`margin-top: auto`).
- **SidebarItem**: height 36, `px 8`, gap 10, radius 4, `2px transparent` border, 13.5/700, leading icon or 20px `IconTile`, right-aligned mono count in `--ink-4`. Hover `--hover`. Active: background `--cat`, text `#111`, border `--edge`, `aria-current="page"`, and children (sub-links 13/500, indented 38px) shown.
- **TopBar**: height 56, `px 16`, `--surface`, bottom `1px --line-soft`. Left: back link and breadcrumb `Label`. Right: actions slot.
- Below 768px the sidebar becomes an off-canvas drawer opened from a TopBar button.

| Component    | Props |
|--------------|-------|
| Sidebar      | `header`, `footer`, `children` |
| SidebarGroup | `label`, `children` |
| SidebarItem  | `icon`, `label`, `count`, `active`, `href`, `children` (sub-links) |
| TopBar       | `back` (`{ href, label }`), `breadcrumb`, `actions` |

### 4.16 Hero · *planned*

A `Card` with `p 24 → 48`, tint `color-mix(in srgb, var(--cat) 34%, var(--surface))`.
Contents: eyebrow row (mono index chip + `Label`), Display h1, Lead (`max-width 640`, `mt 16`),
then a slot for badges (`mt 22`, gap 12). Decoration: one oversized outline icon (~360px, stroke 0.8,
`--ink` at 9% opacity) bleeding off the bottom right, `aria-hidden`.

| Prop       | Type        | Default |
|------------|-------------|---------|
| `index`    | `string`    | —       |
| `eyebrow`  | `string`    | —       |
| `title`    | `ReactNode` (may include one `<em>`) | — |
| `lead`     | `string`    | —       |
| `icon`     | `ReactNode` (decorative) | — |
| `children` | badges row  | —       |

### 4.17 SectionHeader · *planned*

h2 (Sentient 24–28/500) left, optional action right (usually a ghost Button or a Segmented), `mb 16`.

| Prop     | Type        | Default |
|----------|-------------|---------|
| `title`  | `string`    | —       |
| `action` | `ReactNode` | —       |
| `as`     | `'h2' \| 'h3'` | `'h2'` |

---

## 5. Layout

| Token             | Value |
|-------------------|-------|
| `--header-height` | 56px  |
| `--sidebar-width` | 248px |
| Content max width | 1120px, centred, `padding-inline: clamp(16px, 3vw, 40px)` |
| Spacing unit      | 4px. Use multiples: 4, 8, 12, 16, 20, 24, 32, 48 |

- App shell: sidebar and scrolling main side by side; below 768px the sidebar is a drawer.
- Grids: feature cards `repeat(auto-fit, minmax(240px, 1fr))`, gap 16; list rows `repeat(auto-fill, minmax(230px, 1fr))`, gap 12.
- Vertical rhythm: 48px between sections, 16px under a section header.

---

## 6. Voice

Short, plain and reassuring. Facts, not hype: "Runs in your browser." "No sign-up." Sentence case
everywhere. No emoji in UI chrome.

---

## 7. Accessibility

- Text meets 4.5:1 on `--paper` and `--surface` in both themes. `--ink-4` is only for placeholders and decorative counts.
- Text on pastels, caramel and latte is always `#111`.
- Category is never shown by colour alone: tiles carry icons; active nav items also change weight and border.
- Real elements only: `<button>`, `<a href>`, `<input>` with `<label>`. Never `onClick` on a `div`.
- Every interactive element shows the focus outline. Hit targets are at least 32px (most are 36–38px).
- Composite widgets follow WAI-ARIA patterns: Accordion (disclosure), Segmented (radio group), Switch (switch).
- The demo has a "Skip to content" link as its first focusable element.

---

## 8. Architecture and conventions (read before any issue)

### 8.1 Folder structure

```
index.html                 # loads Fontshare fonts, mounts the demo
src/
  main.jsx                 # demo entry
  App.jsx                  # demo shell; auto-loads every demo section
  styles/
    tokens.css             # §2, :root and .dark
    base.css               # reset, body, .tu-root, motion, focus, .tu-press, .tu-stripes, ::selection
  lib/
    cx.js                  # cx(...args) → class string
  icons/                   # inline SVG components (stroke = currentColor)
  components/
    index.js               # public exports: one line per component, written once in the foundation issue
    Button/
      Button.jsx
      Button.css
    Card/ ...
  demo/
    sections/
      ButtonDemo.jsx       # one file per component; picked up automatically
      ...
```

### 8.2 Avoiding merge conflicts between parallel agents

- The foundation issue creates **every** component folder with a stub (`export function X() { return null }`
  and an empty `.css`), writes `components/index.js` with all exports, and wires the demo to load sections with
  `import.meta.glob('./demo/sections/*.jsx', { eager: true })`.
- After that, a component issue edits **only** its own `src/components/<Name>/` folder and its own
  `src/demo/sections/<Name>Demo.jsx`. Touching anything else needs a note in the PR explaining why.
- Shared needs (a new token, a new icon) go in the PR description as a request, or as a small separate PR.

### 8.3 CSS conventions

- Class prefix `tu-`. Block: `.tu-button`. Part: `.tu-card__title`. Variants and sizes as data attributes:
  `.tu-button[data-variant="primary"]`, `.tu-button[data-size="lg"]`. States use real attributes where they exist:
  `[aria-pressed="true"]`, `[aria-expanded="true"]`, `[aria-checked="true"]`, `:disabled`, `[aria-invalid="true"]`.
- Each component imports its own CSS at the top of its `.jsx` (`import './Button.css'`).
- Only tokens from `tokens.css`. No hex values, except `#111` via `--on-cat`.
- No `!important` outside the reduced-motion rule. Selectors at most two levels deep.
- Mobile-first; one breakpoint at 768px unless a component spec says otherwise.

### 8.4 Component conventions

- Named exports only. Function components with `forwardRef` for anything that renders a focusable or measurable root.
- Spread `...rest` onto the root and merge `className` with `cx()`.
- Controlled and uncontrolled support where it applies (`value` + `onChange`, or `defaultValue`).
- Generate ids with `React.useId()` for label, hint and panel associations.
- JSDoc on each exported component listing its props (we are not adding TypeScript).
- No new dependencies.

### 8.5 Definition of done (every component issue)

- [ ] Matches §4 for this component, in light and dark (toggle in the demo).
- [ ] Hover, active, focus-visible and disabled states (where they apply) all present and smooth.
- [ ] Works by keyboard alone; correct roles and ARIA attributes.
- [ ] Reduced motion respected.
- [ ] Demo section added in `src/demo/sections/<Name>Demo.jsx` showing every variant and state.
- [ ] Only tokens used; no files outside the component's folder and demo section changed.
- [ ] `npm run build` passes with no warnings.

---

## 9. Work plan

Tracked as GitHub issues labelled `design-system`, with a tracking issue listing them in order.

| Wave | Runs in parallel? | Issues |
|------|-------------------|--------|
| 0    | No, blocks everything | Foundation: remove Tailwind, tokens, base CSS, stubs, demo shell |
| 1    | Yes, all at once  | Button · Card · Label + Kbd · Badge + Chip · IconTile · Input + Textarea · Select + Switch · Segmented · Accordion · Sidebar + TopBar · Hero + SectionHeader |
| 2    | Yes               | SearchTrigger (needs Kbd) · ConfigForm (needs Button, Input, Select, Switch, Segmented) |
| 3    | No                | Demo page: rebuild App as the full catalogue in the chosen look; update README |
