# Contributing to trace-ui

How trace-ui is built. For how it looks and behaves, see [DESIGN.md](DESIGN.md).

## 1. Stack and dependency policy

| Decision | Choice |
|---|---|
| UI | React 18, function components only |
| Styling | **Plain CSS**: one `tokens.css`, one `base.css`, one `.css` file per component. **No Tailwind, PostCSS, CSS-in-JS or CSS Modules.** |
| Runtime dependencies | `react`, `react-dom`. **Nothing else.** |
| Dev dependencies | `vite`, `@vitejs/plugin-react`. Nothing else without a discussed reason. |
| Fonts | DM Sans (OFL), loaded from Google Fonts in the playground (DESIGN.md › Type). The library ships no font files and adds no font dependency; apps load it themselves. |
| Class names | One static class per element, no class-name helper (§4) |
| Icons | Inline SVG components in `src/icons/`, not an icon package |
| Theming | CSS custom properties; dark mode = `.dark` class on `<html>` |


## 2. Folder structure

```
index.html                 # loads DM Sans from Google Fonts, mounts the playground
src/
  main.jsx                 # playground entry
  App.jsx                  # playground shell; imports every section
  styles/
    tokens.css             # DESIGN.md › Tokens, :root and .dark
    base.css               # reset, body, .tu-root, motion, focus, .tu-press, .tu-stripes, ::selection
  icons/                   # inline SVG components (stroke = currentColor), re-exported by components/index.js
  components/
    index.js               # public exports, one line per component
    Button/
      index.jsx
      Button.css
    Card/ ...
  playground/
    playground.css         # playground page only, not part of the library
    sections/
      ButtonDemo.jsx       # one per component issue; imports from components/index.js
      ...
```

## 3. Parallel work without merge conflicts

- The foundation work creates **every** component folder with a stub (`export function X() { return null }`
  and an empty `.css`), writes `components/index.js` with all exports, creates a stub playground section per component
  issue, and imports every section in `App.jsx`.
- Playground sections import only from `components/index.js` (`import { Button, SearchIcon } from '../../components'`;
  it re-exports the icons too), never from a
  component folder, so the playground uses the same public API as an app and a missing export fails the build.
- Lay out playground sections with the classes in `playground.css` (`playground__row`, `playground__stack`,
  `playground__grid`, `playground__caption`), not inline `style` objects.
- After that, a component PR edits **only** its own `src/components/<Name>/` folder and its own
  `src/playground/sections/<Name>Demo.jsx`. The one exception: a PR that adds a new section file also adds its import
  and `<Section>` line to `App.jsx`. Touching anything else needs a note in the PR explaining why.
- Shared needs (a new token, a new icon) go in the PR description as a request, or as a small separate PR.

## 4. CSS conventions

- Class prefix `tu-`. Block: `.tu-button`. Part: `.tu-card__title`. Variants and sizes as data attributes:
  `.tu-button[data-variant="primary"]`, `.tu-button[data-size="lg"]`. States use real attributes where they exist:
  `[aria-pressed="true"]`, `[aria-expanded="true"]`, `[aria-checked="true"]`, `:disabled`, `[aria-invalid="true"]`.
- The class string never depends on props. Anything that varies is an attribute: an optional lift is
  `data-interactive={interactive || undefined}` (styled in `base.css`), and an exception like the ghost button
  cancels the lift in its own CSS (`.tu-button[data-variant="ghost"]:hover { transform: none; box-shadow: none }`).
- Each component imports its own CSS at the top of its `.jsx` (`import './Button.css'`).
- `tokens.css` and `base.css` load before any component CSS (`main.jsx` imports them before `App`), so a
  component overrides base behaviour in its own CSS at the same specificity. Never raise specificity to beat `base.css`.
- Only tokens from `tokens.css` (DESIGN.md › Tokens). No hex values, except `#111` via `--on-cat`.
- No `!important` outside the reduced-motion rule. Selectors at most two levels deep.
- Mobile-first; one breakpoint at 768px unless a component spec says otherwise.

## 5. Component conventions

- Indent with tabs, shown at width 4, in every code file (`.editorconfig`). Markdown keeps spaces.
- Named exports only. Function components with `forwardRef` for anything that renders a focusable or measurable root.
  Declare the render function as `function ButtonRender(props, ref)` and export it on its own line below:
  `export const Button = forwardRef(ButtonRender);`. Don't pass an inline function to `forwardRef`.
- No `...rest` and no prop spreading. Every prop a component accepts is named in its signature, documented in its
  JSDoc and passed to the element explicitly (`onClick={onClick}`). Props it doesn't list are ignored, so add a
  native prop (`onBlur`, `aria-controls`, …) to the list when a caller needs it. Every component accepts `id`;
  aria and data props are destructured by name (`'aria-label': ariaLabel`).
- Merge `className` into a variable first, then pass it:
  `` const classes = `tu-button ${className}`.trim(); `` … `className={classes}`, with `className = ''` as the default.
  Any trimmed string goes into a variable before it is used; never call `.trim()` inline in a prop or argument.
- Render conditionally with a ternary: `{label ? <Label>{label}</Label> : null}`. Never `{label && <Label />}`.
- Controlled and uncontrolled support where it applies (`value` + `onChange`, or `defaultValue`).
- Generate ids with `React.useId()` for label, hint and panel associations.
- JSDoc on each exported component listing its props (we are not adding TypeScript).
- No new dependencies.

## 6. Definition of done (every component PR)

- [ ] Matches the component's spec in DESIGN.md › Components, in light and dark (toggle in the playground).
- [ ] Hover, active, focus-visible and disabled states (where they apply) all present and smooth.
- [ ] Works by keyboard alone; correct roles and ARIA attributes.
- [ ] Reduced motion respected.
- [ ] Playground section `src/playground/sections/<Name>Demo.jsx` filled in showing every variant and state.
- [ ] Only tokens used; no files outside the component's folder and playground section changed.
- [ ] `npm run build` passes with no warnings.

## 7. Pull requests

- One component (or one issue) per PR, branched from `main`.
- Touch only the files listed for that work (§3).
- No new dependencies, no Tailwind, tokens only.
- Reference the issue with `Closes #<number>`.
