# umber

A warm, minimal React component library styled with plain CSS. Warm paper surfaces, ink text, brown accents and
pastel categories, in light and dark. Published on npm as **`umber-react`**.

It includes Button, Card, Label, Kbd, Badge, Chip, IconTile, Input and Textarea, Select, Switch, Segmented,
Accordion, ConfigForm (forms built from a config), Sidebar and TopBar, Hero and SectionHeader, plus a small set of
inline SVG icons.

## Install

```sh
npm install umber-react
```

`react` and `react-dom` 18 or newer are peer dependencies.

## Use

Import components and render them. There is no stylesheet to import and no wrapper to add: each component loads its
own CSS, and the design tokens load with the package.

```jsx
import { Button, Card, CardContent } from 'umber-react';

export function Example() {
	return (
		<Card>
			<CardContent>
				<Button variant="primary">Save</Button>
			</CardContent>
		</Card>
	);
}
```

This needs a bundler that handles CSS imports (Vite, Next.js, webpack, Parcel and so on). Only the CSS of the
components you use ends up in your build.

Component styles never touch the rest of your page. Each component root carries a `tu-base` class whose base styles
(font, box-sizing, focus ring, theme fade) apply only to that component and stay at zero specificity, so any
`className` you pass wins.

**Font.** The components use DM Sans. Load it yourself, for example from Google Fonts:

```html
<link
	rel="stylesheet"
	href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..800;1,9..40,300..800&display=swap"
/>
```

**Optional page reset.** To let umber style the whole page as well (body font and paper background, no default
margins, block images), import the reset once:

```js
import 'umber-react/reset.css';
```

TypeScript types ship with the package.

## Theming

All colours, radii, shadows and timings are CSS custom properties.

- **Dark mode:** add the `dark` class to `<html>`. To follow the system setting without a light flash, set it in a
  small inline script before first paint (see `index.html` in this repo).
- **Category colour:** `--cat` drives icon tiles, tints and the active sidebar item. It defaults to `--latte`. Set it
  per scope with a pastel name, `<div data-cat="coral">`, or map your own categories in CSS:

  ```css
  [data-cat="pdf"] { --cat: var(--coral); }
  ```

## Develop

```sh
npm install
npm run dev         # the catalogue page at http://localhost:5173
npm run build       # the npm package into dist/
npm run build:demo  # the catalogue page into dist-demo/
```

The catalogue page (`src/App.jsx` and `src/playground/`) shows every component in every variant and state.

## Dependencies

The only runtime dependencies are the `react` and `react-dom` peers. Styling is plain CSS (one file per component):
no Tailwind, PostCSS, CSS-in-JS or CSS Modules, and icons are inline SVG components rather than an icon package.

## Design and contributing

- [DESIGN.md](DESIGN.md): tokens, type, motion, every component's spec, layout, copy and accessibility.
- [CONTRIBUTING.md](CONTRIBUTING.md): stack, folder layout, code conventions and releasing.

## License

MIT
