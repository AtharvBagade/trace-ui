<div align="center">

# umber

A warm, minimal React component library. Paper surfaces, ink text, brown accents and pastel categories, in light
and dark.

[![npm version](https://img.shields.io/npm/v/umber-react?color=8a5a3b&label=npm)](https://www.npmjs.com/package/umber-react)
[![license](https://img.shields.io/npm/l/umber-react?color=b08463)](LICENSE)
[![types](https://img.shields.io/npm/types/umber-react?color=4a3426)](https://www.npmjs.com/package/umber-react)
[![react](https://img.shields.io/npm/dependency-version/umber-react/peer/react?color=e0c7aa&label=react)](https://react.dev)

[npm](https://www.npmjs.com/package/umber-react) · [Design](DESIGN.md) · [Contributing](CONTRIBUTING.md)

</div>

---

## Highlights

- **Import and render.** No stylesheet to import and no provider or wrapper: each component brings its own CSS.
- **Plain CSS.** One small file per component, driven by CSS custom properties. No Tailwind, CSS-in-JS or CSS Modules.
- **Stays in its lane.** Component styles never touch the rest of your page, sit at zero specificity so your
  `className` wins, and inherit your app's font.
- **Light and dark.** One class on `<html>` switches every token, with a smooth fade between themes.
- **Accessible by default.** Real buttons, inputs and labels, WAI-ARIA patterns, visible focus and reduced motion.
- **Small.** No runtime dependencies beyond React, and only the CSS of the components you use reaches your build.
- **Typed.** TypeScript declarations ship with the package.

## Install

```sh
npm install umber-react
```

Requires `react` and `react-dom` 18 or newer, and a bundler that handles CSS imports (Vite, Next.js, webpack,
Parcel and so on).

## Quick start

```jsx
import { Button, Card, CardContent, CardTitle } from 'umber-react';

export function Welcome() {
	return (
		<Card>
			<CardContent>
				<CardTitle>Invoices</CardTitle>
				<Button variant="primary">New invoice</Button>
			</CardContent>
		</Card>
	);
}
```

That's all: the tokens, base styles and each component's CSS load with the import.

## Components

| Group | Components |
|---|---|
| Actions | `Button` · `Chip` |
| Content | `Card` with `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `CardMeta`, `CardPreview` |
| Text and status | `Label` · `Kbd` · `Badge` · `IconTile` |
| Forms | `Input` · `Textarea` · `Select` · `Switch` · `Segmented` · `ConfigForm` |
| Layout and navigation | `Accordion` · `Sidebar`, `SidebarGroup`, `SidebarItem` · `TopBar` · `Hero` · `SectionHeader` |

Every component forwards `ref` and accepts `className` and `id`. Props are documented in each component's JSDoc and
show up in your editor.

### Forms from a config

`ConfigForm` builds a validated form from a list of fields, with sections and rules that react to the current values.

```jsx
import { ConfigForm } from 'umber-react';

<ConfigForm
	sections={[
		{
			id: 'billing',
			title: 'Billing',
			fields: [
				{ name: 'email', type: 'email', label: 'Billing email', required: true },
				{ name: 'recurring', type: 'switch', label: 'Recurring invoice' },
				{
					name: 'interval',
					type: 'segmented',
					label: 'Every',
					options: ['Week', 'Month', 'Quarter'],
					disabled: (values) => !values.recurring,
					required: (values) => values.recurring,
				},
			],
		},
	]}
	onSubmit={(values) => save(values)}
/>
```

Built-in validators (`validators.email`, `minLength`, `maxLength`, `minValue`, `maxValue`) are exported for reuse,
and `validate` accepts one validator or an array; the first failing message is shown.

### Icons

A small set of inline SVG icons, decorative by default:
`SearchIcon`, `ChevronDownIcon`, `ChevronRightIcon`, `ArrowLeftIcon`, `PlusIcon`, `MinusIcon`, `CheckIcon`,
`MenuIcon`, `XIcon`, `HomeIcon`, `ClockIcon`, `StarIcon`, `FileIcon`, `ReceiptIcon`, `BriefcaseIcon`.

```jsx
<Button leadingIcon={<SearchIcon />}>Search</Button>
```

## Theming

Colours, radii, shadows and timings are all CSS custom properties, so you can override any of them:

```css
:root {
	--accent: #7a4f33;
	--r: 12px;
}
```

- **Dark mode.** Add the `dark` class to `<html>`. To follow the system setting without a light flash, set it in a
  small inline script before first paint (see [`index.html`](index.html)).
- **Category colour.** `--cat` drives icon tiles, tints and the active sidebar item, and defaults to `--latte`. Set
  it per scope with a pastel name, `<div data-cat="coral">`, or map your own categories:

  ```css
  [data-cat="pdf"] { --cat: var(--coral); }
  ```

- **Font.** Components inherit your app's font.

### Optional page reset

To let umber style the whole page too (paper background, text size and colour, no default margins, block images),
import the reset once:

```js
import 'umber-react/reset.css';
```

## Develop

```sh
npm install
npm run dev         # catalogue of every component at http://localhost:5173
npm run build       # the npm package into dist/
npm run build:demo  # the catalogue into dist-demo/
```

- [DESIGN.md](DESIGN.md): tokens, type, motion, each component's spec, layout, copy and accessibility.
- [CONTRIBUTING.md](CONTRIBUTING.md): stack, folder layout, code conventions and releasing.

## License

[MIT](LICENSE)
