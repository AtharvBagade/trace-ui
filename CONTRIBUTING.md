# Contributing to umber

How umber is built. For how it looks and behaves, see [DESIGN.md](DESIGN.md).

## 1. Stack and dependency policy

| Decision | Choice |
|---|---|
| UI | React 18, function components only |
| Styling | **Plain CSS**: one `tokens.css`, one `base.css`, one `.css` file per component. **No Tailwind, PostCSS, CSS-in-JS or CSS Modules.** |
| Package | Published to npm as `umber-react`. ES modules only; `react` and `react-dom` (>=18) are peer dependencies. |
| Runtime dependencies | None beyond the React peers. **Nothing else.** |
| Dev dependencies | `vite`, `@vitejs/plugin-react`, `typescript` and `@types/react` (types only, never shipped), and `react`/`react-dom` for the playground. Nothing else without a discussed reason. |
| Fonts | DM Sans (OFL), loaded from Google Fonts in the playground (DESIGN.md › Type). The library ships no font files and adds no font dependency; apps load it themselves. |
| Class names | One static class per element, no class-name helper (§4) |
| Icons | Inline SVG components in `src/icons/`, not an icon package |
| Theming | CSS custom properties; dark mode = `.dark` class on `<html>` |


## 2. Folder structure

```
index.html                 # loads DM Sans from Google Fonts, mounts the playground
vite.config.js             # playground dev server and demo build (dist-demo/)
vite.lib.config.js         # npm package build (dist/), one file per module with its CSS import kept
tsconfig.types.json        # generates dist/*.d.ts from the JSDoc
src/
  index.js                 # package entry: imports tokens.css and base.css, re-exports components
  main.jsx                 # playground entry
  App.jsx                  # playground shell; imports every section
  styles/
    tokens.css             # DESIGN.md › Tokens, :root and .dark
    base.css               # .tu-base (scoped, zero specificity), motion, focus, .tu-press, .tu-stripes
    reset.css              # optional page-wide reset, shipped as umber-react/reset.css; the playground imports it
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
- `tokens.css` and `base.css` load before any component CSS (`src/index.js` imports them before the components).
  The `.tu-base` rules sit inside `:where()` at zero specificity, so a component's own rules always beat them.
  Never raise specificity to beat `base.css`, and never add page-wide selectors (`body`, `*`, bare tags) to it:
  those belong in `reset.css`.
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
- Every component root carries `tu-base` first, which applies the scoped base styles without any wrapper. Merge
  `className` into a variable first, then pass it:
  `` const classes = `tu-base tu-button ${className}`.trim(); `` … `className={classes}`, with `className = ''` as the
  default.
  Any trimmed string goes into a variable before it is used; never call `.trim()` inline in a prop or argument.
- Render conditionally with a ternary: `{label ? <Label>{label}</Label> : null}`. Never `{label && <Label />}`.
- Controlled and uncontrolled support where it applies (`value` + `onChange`, or `defaultValue`).
- Generate ids with `React.useId()` for label, hint and panel associations.
- JSDoc on each exported component listing its props as `@param {type} [props.name]` lines; the package's TypeScript
  types are generated from it. Hyphenated props (`aria-label`, `data-cat`) go in a sentence in the description
  ("Also takes `aria-label` …"), not in `@param` tags: TypeScript can't read bracketed names and drops every prop
  listed after one.
- No new dependencies.

## 6. Definition of done (every component PR)

- [ ] Matches the component's spec in DESIGN.md › Components, in light and dark (toggle in the playground).
- [ ] Hover, active, focus-visible and disabled states (where they apply) all present and smooth.
- [ ] Works by keyboard alone; correct roles and ARIA attributes.
- [ ] Reduced motion respected.
- [ ] Playground section `src/playground/sections/<Name>Demo.jsx` filled in showing every variant and state.
- [ ] Only tokens used; no files outside the component's folder and playground section changed.
- [ ] `npm run build` (package and types) and `npm run build:demo` pass with no warnings.

## 7. Pull requests

- One component (or one issue) per PR, branched from `main`.
- Touch only the files listed for that work (§3).
- No new dependencies, no Tailwind, tokens only.
- Reference the issue with `Closes #<number>`.

## 8. Releasing

1. Bump `version` in `package.json` (semver: patch for fixes, minor for new components or props, major for
   breaking changes).
2. `npm run build`, then `npm pack --dry-run` to check the file list: only `dist/`, `README.md`, `LICENSE` and
   `package.json`.
3. Log in once per machine with `npm login`.
4. `npm publish`. `prepublishOnly` runs the build again first.
5. Tag the release: `git tag v<version>` and `git push --tags`.
