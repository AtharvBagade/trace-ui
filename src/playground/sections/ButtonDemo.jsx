import { Button } from '../../components';

const stack = { display: 'grid', gap: 16 };
const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 };

// Icons are not exported from the public barrel, so the demo draws its own.
const plusIcon = (
	<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
		<path d="M12 5v14M5 12h14" />
	</svg>
);

const arrowIcon = (
	<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<path d="M5 12h14m-6-6 6 6-6 6" />
	</svg>
);

export default function ButtonDemo() {
	return (
		<div style={stack}>
			<div style={row}>
				<Button variant="primary">Primary</Button>
				<Button>Secondary</Button>
				<Button variant="ghost">Ghost</Button>
				<Button variant="cat">Cat</Button>
			</div>
			<div style={row}>
				<Button variant="primary" size="sm">Small</Button>
				<Button variant="primary">Medium</Button>
				<Button variant="primary" size="lg">Large</Button>
			</div>
			<div style={row}>
				<Button size="sm">Small</Button>
				<Button>Medium</Button>
				<Button size="lg">Large</Button>
			</div>
			<div style={row}>
				<Button variant="primary" leadingIcon={plusIcon}>New file</Button>
				<Button trailingIcon={arrowIcon}>Continue</Button>
				<Button variant="ghost" leadingIcon={plusIcon}>Add row</Button>
				<Button variant="cat" size="lg" trailingIcon={arrowIcon}>Get started</Button>
			</div>
			<div style={row}>
				<Button variant="primary" disabled>Primary</Button>
				<Button disabled>Secondary</Button>
				<Button variant="ghost" disabled>Ghost</Button>
				<Button variant="cat" disabled>Cat</Button>
			</div>
		</div>
	);
}
