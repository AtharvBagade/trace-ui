# trace-ui design

Warm paper, ink text, brown accents, pastel categories, DM Sans throughout. Controls lift on hover and settle on press.

## Rules

- Surfaces are warm off-white (light) or warm near-black (dark). No pure `#fff`/`#000` surfaces, no cool greys.
- Espresso = primary actions and selected states. Caramel/latte = warmth. Ink = text. **No yellow.**
- One pastel per category (`--cat`), used in icon tiles, tints and badges only; never body text or large raw fills.
- Hierarchy from size, weight and tracking; one font family.
- Borders 1px `--edge`; depth from soft warm shadows.
- Component CSS uses tokens only. The one literal allowed is `#111` (`--on-cat`) for text on pastel, caramel or latte.

## Tokens

Defined on `:root`, overridden under `.dark`. Columns: light, dark.

```
Surfaces
--paper        #f7f5f0  #161513   page
--paper-2      #f2efe8  #121110   sidebar, recessed
--surface      #fdfcf9  #1e1d1b   cards, top bar
--surface-2    #efebe3  #272523   wells, segmented track, code
--field        #ffffff  #1a1917   inputs

Ink
--ink          #2a2723  #e6e2da   text
--ink-2        #4d4943  #c2bdb3   lead, secondary
--ink-3        #6e6a62  #9a958b   labels, meta
--ink-4        #9e998f  #6f6a62   placeholders, counts only
--ink-rgb      42 39 35 230 226 218

Browns
--espresso     #4a3426  #e3c9ac   primary, selected, neutral badge, switch on
--on-espresso  #fbf6ef  #1e1611   text on espresso
--caramel      #b08463  #c39a74   warm CTA, logo tile
--latte        #e0c7aa  #a88a6c   default --cat, ::selection
--accent       #8a5a3b  #d6ad86   links, focus outline

Lines and states
--edge         #2a272321 #ffffff17  borders
--edge-strong  #2a27233d #ffffff33  hover borders
--line-soft    #2a272314 #ffffff0f  dividers
--hover        #2a27230a #ffffff0b  hover wash
--active       #1111111a #f5f2ea1f  pressed wash
--success      #12804a  #5fd99a
--warning      #9a6500  #f2c14e
--danger       #d4291b  #ff7a6e

Pastels
--apricot #f4c79a #cfa074   --coral #f3b1a8 #d08f86   --rose #f1b3cb #c98ca6   --lavender #d2c9f0 #a99fcb
--blue    #a9b5ef #7f8fd0   --cyan  #a8dde3 #83b9bf   --mint #aee3c6 #86bfa1   --acid     #d6ecaa #a9c27f

--cat: var(--latte)   override per scope with a pastel name: data-cat="coral" (rules in tokens.css)
                      apps map their own categories: [data-cat="pdf"] { --cat: var(--coral) }
--on-cat: #111
Tint: color-mix(in srgb, var(--cat) 34%, var(--surface))

Radius   --r-kbd 3  --r-xs 4 (nav, mini cards)  --r-icon 5  --r-sm 6 (badges)
         --r 10 (buttons, chips, fields)  --r-lg 14 (cards, hero)  --r-full 9999
Border   --bw 1px; icon tiles 2px --edge

Shadow (light | dark)
--sh-sm  0 1px 2px #2a27230f                         | 0 1px 2px #0000004d
--sh     0 1px 2px #2a27230d, 0 4px 14px #2a27230f   | 0 1px 2px #00000040, 0 6px 18px #00000047
--sh-lg  0 2px 4px #2a27230d, 0 12px 28px #2a272314  | 0 2px 6px #0000004d, 0 14px 32px #00000059
--sh-xl  0 4px 8px #2a27230f, 0 20px 44px #2a27231a  | 0 4px 10px #00000052, 0 22px 48px #00000066
Keycaps only: 1.5px 1.5px 0 rgba(0,0,0,.35)

Motion   --ease cubic-bezier(.2,.8,.2,1)  --dur-fast 140ms  --dur 180ms  --dur-slow 240ms
Layout   --header-height 56px  --sidebar-width 248px  content max 1120px, padding-inline clamp(16px,3vw,40px)
Spacing  multiples of 4: 4 8 12 16 20 24 32 48
```

## Type

```
--font-sans: "DM Sans", "Helvetica Neue", Arial, system-ui, sans-serif;   font-optical-sizing: auto
--font-mono: ui-monospace, "SF Mono", SFMono-Regular, "JetBrains Mono", Menlo, Consolas, monospace
```

DM Sans is OFL. Load via Google Fonts (`DM+Sans:ital,opsz,wght@0,9..40,300..800;1,9..40,300..800`) or `@fontsource-variable/dm-sans`.

| Role | Size (mobile → md) | LH | Weight | Tracking | Colour |
|---|---|---|---|---|---|
| Display h1 | 52 → 84 | 0.95 | 650 | -0.04em | ink |
| Section h2 | 24 → 28 | 1 | 650 | -0.03em | ink |
| Card title h3 | 21 | 1.05 | 650 | -0.025em | ink |
| Lead | 18 → 20 | 1.4 | 450 | 0 | ink-2 |
| Body | 15 | 1.5 | 400 | 0 | ink |
| Control | 14 | 1.3 | 600 | 0 | — |
| Label | 12.5 | 1.4 | 600 | 0 | ink-3 |
| Mono micro | 9–11 | 1.4 | 900 | 0 | — |

Body 400–500, max weight 700 outside headings. Italic only in running text. Sentence case everywhere, no uppercase labels. Counts use `tabular-nums`.

## Motion and interaction

```css
.tu-root, .tu-root * {
  transition-property: background-color, border-color, color, box-shadow, transform, opacity;
  transition-duration: var(--dur-slow), var(--dur-slow), var(--dur-slow), var(--dur-fast), var(--dur-fast), var(--dur);
  transition-timing-function: var(--ease);
}
.tu-press:hover  { transform: translateY(-1px); box-shadow: var(--sh); }   /* cards raise this to --sh-lg */
.tu-press:active { transform: none; box-shadow: var(--sh-sm); }
.tu-press--lg:hover { box-shadow: var(--sh-xl); }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .tu-root, .tu-root * { transition: none !important } .tu-press:hover { transform: none } }
.tu-stripes { background-image: repeating-linear-gradient(-45deg, transparent 0 8px, rgb(127 100 80/.09) 8px 9px); }
```

- Object-like elements (button, chip, card, list row) use `.tu-press`. Links, nav items, ghost buttons use the `--hover` wash.
- Resting/hover shadow: buttons, chips, rows `sh-sm/sh`; cards `sh/sh-lg`; feature cards `sh/sh-xl`.
- Disabled: `opacity .4`, `cursor: not-allowed`, no lift.
- Theme switch fades, never flashes. Accordion height uses `grid-template-rows 0fr→1fr`. Switch knob uses `translateX`. Never animate width, height, top or left.

## Components

All components forward `className`, `ref` and `...rest` to the root. Props are `name: type = default`. An `as` prop only accepts the tags listed for it; anything else logs a console warning and renders the default tag.

**Button** `.tu-button[data-variant][data-size]` · inline-flex, gap 8, `--r`, 1px border, 14/600, `.tu-press`
- `primary` espresso bg/border, on-espresso text · `secondary` surface, edge · `ghost` transparent, hover wash, no lift · `cat` caramel, `#111`
- sizes `sm` 32/13 · `md` 38/14 · `lg` 46/15/700
- `variant: 'primary'|'secondary'|'ghost'|'cat' = 'secondary'` · `size: 'sm'|'md'|'lg' = 'md'` · `type = 'button'` · `disabled`

**Card** `.tu-card[data-variant]` · surface, 1px edge, `--r-lg`, `--sh`, overflow hidden
- `default` · `flat` no shadow · `accent` cat bg, `#111` text, nested cards `#fffdf8` (dark `#181818`) · `ink` espresso bg, max one per view
- Parts: `CardHeader`, `CardTitle` 21/650, `CardDescription` 14 ink-3, `CardContent`, `CardFooter` (top line-soft), `CardMeta` (px16 py10, bottom border, Label each end), `CardPreview` (min-h 150, p24, stripes over cat tint, bottom border)
- `variant = 'default'` · `interactive: boolean` (adds `.tu-press`) · `as: 'div'|'a'|'article'|'button' = 'div'`

**Label** `.tu-label` · 12.5/600 ink-3 · `as: 'span'|'p'|'label'|'div' = 'span'`

**Kbd** one `<kbd class="tu-kbd">` per key · mono 10.5/700, h16, px4, `--r-kbd`, surface, 1px edge, keycap shadow, gap 4 · `keys: string[]`

**Badge** h24, px8, `--r-sm`, 12/600, not interactive
- `neutral` espresso/on-espresso · `status` transparent, ink-2, 6px dot · `pastel` color bg, `#111`, 1px edge
- `tone: 'neutral'|'status'|'pastel' = 'neutral'` · `status: 'success'|'warning'|'danger' = 'success'` · `color = 'mint'`

**Chip** `<button class="tu-chip" aria-pressed>` · min-h 30, px11, `--r`, 12.5/600, surface, 1px edge, `.tu-press`; selected espresso/on-espresso; danger = danger border/text
- `selected = false` · `tone: 'default'|'danger' = 'default'` · `onClick`

**IconTile** 32 (`--r-icon`) or 20 (`--r-xs`), 2px edge, color bg, 16px icon stroke 2 `#111`; decorative unless `label`
- `icon: ReactNode` · `color: token name | 'cat' = 'cat'` · `size: 20|32 = 32` · `label` (adds `role="img"`, `aria-label`)

**Input / Textarea** `<div class="tu-field">` → `<label for>`, control, hint or error (not a wrapping `<label>`: screen readers would read the hint and error twice)
- control h38 (textarea rows 3, py10), px12, `--r`, field bg, 1px edge, 14.5/500, placeholder ink-4, hover edge-strong; error = danger border + message, `aria-invalid`, `aria-describedby`
- `label` · `hint` · `error` · `required` (danger asterisk) · native attributes

**Select** native `<select>` styled as Input, token-coloured chevron · same field props · `options: (string | {value,label})[]` · `value`/`onChange`

**Switch** `<button role="switch" aria-checked>` · 40×24, `--r-full`, 1px edge; track surface-2 → espresso; knob 18 surface `--sh-sm`, `translateX(16px)`; needs visible label or `aria-label`
- hint or error under the switch in the Input `.tu-field` wrapper (error replaces hint, `aria-describedby`); error = danger track border + `aria-invalid`; required = danger asterisk after the label + `aria-required`
- `checked = false` · `onChange(checked)` · `label` · `hint` · `error` · `required` · `disabled`

**Segmented** `role="radiogroup"` of `role="radio"` buttons · track surface-2, `--r`, p2, 1px edge; option h30, px12, 12.5/600; selected surface + sh-sm + ink, others ink-3; arrow keys, roving tabIndex
- field props as Input, in the `.tu-field` wrapper: visible label above the group (`aria-labelledby`; without it pass `aria-label`), hint or error below (error replaces hint, `aria-describedby`); error = danger track border + `aria-invalid`; required = danger asterisk + `aria-required`
- `options: (string | {value,label})[]` · `value` · `onChange(value)` · `label` · `hint` · `error` · `required` · `disabled`

**Accordion** triggers `<button aria-expanded aria-controls>`, panels `role="region"`; height `grid-template-rows 0fr→1fr` + opacity at `--dur-slow`
- `contained`: rows in one card, line-soft dividers, trigger min-h 52 px16, title 15/600, optional meta label, chevron rotates 180°, open row hover wash
- `separate`: each item a `.tu-press` card (`--r-lg`, sh-sm), optional IconTile, +/− in a 24px surface-2 square
- `items: {id,title,meta?,icon?,content}[]` · `type: 'single'|'multiple' = 'single'` · `defaultOpen: string[] = []` · `variant: 'contained'|'separate' = 'contained'` · `onChange(openIds)`

**ConfigForm** renders a form from config using trace-ui parts
- types: `text|email|number|password` → Input · `textarea` → Textarea · `select` → Select · `segmented` → Segmented · `switch` → Switch
- 2-col grid, gap 14/12; `width: 'half'|'full' = 'full'`. Actions row (top line-soft): primary submit, ghost Reset, status dot + text
- sections: each a `<fieldset>` with a `<legend>` title (h3 size) and optional description, its own 2-col grid, line-soft divider between sections; always open, never collapsible
- rules: `required`, `disabled` and `hidden` take `boolean | (values) => boolean`, re-evaluated on every change; a section's `disabled`/`hidden` applies to all its fields. `optional: true` adds a muted "Optional" after the label
- disabled or hidden fields keep their value in state (re-enabling restores it), are skipped by validation and left out of `onSubmit` values
- each field type is one entry in a type table: its empty value, what counts as empty, its required message, its validators and the component it renders. An unknown `type` throws
- validation: an empty field only fails `required`. Otherwise the type's validators run (email format; min/max as length for text types, value for number), then the field's `validate` (one validator or an array). Validator: `(value, field, values) → string|undefined`; the first message wins and nothing after it runs. Built-ins exported as `validators`; `messages: { required, email, min, max }` overrides default text. Errors show after first submit, then live. On an invalid submit, focus the first invalid field across all sections and set the status to "N fields need attention"
- `fields: FieldConfig[]` or `sections: SectionConfig[]` (one or the other) · `initialValues = {}` · `onSubmit(values)` (valid only) · `submitLabel = 'Submit'`
- FieldConfig: `name`, `type`, `label`, `hint`, `width`, `required`, `optional`, `disabled`, `hidden`, `min`, `max`, `options`, `messages`, `validate`
- SectionConfig: `id`, `title`, `description`, `disabled`, `hidden`, `fields: FieldConfig[]`

**Sidebar / SidebarGroup / SidebarItem / TopBar**
- Sidebar: 248 wide, paper-2, p16; group label = Label (px8, mt12 mb4); footer pinned bottom. Drawer below 768px.
- SidebarItem: h36, px8, gap 10, `--r-xs`, 2px transparent border, 13.5/700, icon or 20px IconTile, mono count ink-4; hover wash; active = cat bg, `#111`, edge border, `aria-current="page"`, sub-links shown (13/500, indent 38)
- TopBar: h56, px16, surface, bottom line-soft; back link + breadcrumb Label left, actions right
- Sidebar `header`, `footer`, `children` · SidebarGroup `label` · SidebarItem `icon`, `label`, `count`, `active`, `href`, `children` · TopBar `back: {href,label}`, `breadcrumb`, `actions`

**Hero** Card with p24→48 and cat tint · eyebrow (mono index chip + Label), Display h1, Lead (max 640, mt16), badges slot (mt22, gap 12); outline icon ~360px, stroke 0.8, ink 9% opacity, bottom-right bleed, `aria-hidden`
- `index` · `eyebrow` · `title` · `lead` · `icon` · `children` (badges)

**SectionHeader** h2 24–28/650 left, optional action right, mb16 · `title` · `action` · `as: 'h2'|'h3' = 'h2'`

## Layout

App shell: sidebar + scrolling main; sidebar becomes a drawer below 768px. Feature cards `repeat(auto-fit, minmax(240px,1fr))` gap 16; list rows `repeat(auto-fill, minmax(230px,1fr))` gap 12. 48px between sections, 16px under a section header.

## Copy

Short, plain, sentence case. Facts, not hype ("Runs in your browser"). No emoji in UI.

## Accessibility

- Text 4.5:1 on paper and surface in both themes; ink-4 only for placeholders and counts.
- Colour never carries meaning alone (tiles have icons; active nav also changes weight and border).
- Real `<button>`, `<a href>`, `<input>` + `<label>`; never `onClick` on a div.
- Focus outline on every interactive element; hit targets ≥ 32px.
- WAI-ARIA patterns: Accordion (disclosure), Segmented (radio group), Switch (switch).
- Pages start with a "Skip to content" link.
