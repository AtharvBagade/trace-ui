import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	CardFooter,
	CardMeta,
	CardPreview,
} from '../../components';

// playground.css is shared, so this section keeps its own layout inline.
const stack = { display: 'grid', gap: 32 };
const subtitle = { marginBottom: 12, fontSize: 12.5, fontWeight: 600, color: 'var(--ink-3)' };
const featureGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 };
const rowGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 12 };
const rowContent = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, fontSize: 14, fontWeight: 600 };
const count = { fontVariantNumeric: 'tabular-nums', color: 'var(--ink-4)' };
const invoice = { width: '100%', maxWidth: 200 };
const invoiceTotal = { display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 600 };

function InvoicePreview() {
	return (
		<Card variant="flat" style={invoice} aria-hidden="true">
			<CardMeta>
				<span>Invoice</span>
				<span>#0042</span>
			</CardMeta>
			<CardContent>
				<div style={invoiceTotal}>
					<span>Total</span>
					<span>$1,280.00</span>
				</div>
			</CardContent>
		</Card>
	);
}

export default function CardDemo() {
	return (
		<div style={stack}>
			<div>
				<p style={subtitle}>Feature cards</p>
				<div style={featureGrid}>
					<Card as="a" href="#card" interactive className="tu-press--lg" style={{ '--cat': 'var(--mint)' }}>
						<CardMeta>
							<span>01</span>
							<span>Finance</span>
						</CardMeta>
						<CardPreview>
							<InvoicePreview />
						</CardPreview>
						<CardHeader>
							<CardTitle>Invoice generator</CardTitle>
							<CardDescription>Fill in the details and download a PDF. Runs in your browser.</CardDescription>
						</CardHeader>
					</Card>
					<Card as="a" href="#card" interactive className="tu-press--lg" style={{ '--cat': 'var(--lavender)' }}>
						<CardMeta>
							<span>02</span>
							<span>Documents</span>
						</CardMeta>
						<CardPreview>
							<InvoicePreview />
						</CardPreview>
						<CardHeader>
							<CardTitle>Receipt scanner</CardTitle>
							<CardDescription>Turn a photo of a receipt into a tidy record.</CardDescription>
						</CardHeader>
					</Card>
				</div>
			</div>

			<div>
				<p style={subtitle}>List rows</p>
				<div style={rowGrid}>
					<Card as="a" href="#card" interactive>
						<CardContent style={rowContent}>
							<span>Invoices</span>
							<span style={count}>12</span>
						</CardContent>
					</Card>
					<Card as="button" interactive>
						<CardContent style={rowContent}>
							<span>Receipts</span>
							<span style={count}>48</span>
						</CardContent>
					</Card>
					<Card as="button" interactive disabled>
						<CardContent style={rowContent}>
							<span>Archived</span>
							<span style={count}>0</span>
						</CardContent>
					</Card>
				</div>
			</div>

			<div>
				<p style={subtitle}>Variants</p>
				<div style={featureGrid}>
					<Card as="article">
						<CardHeader>
							<CardTitle>Default</CardTitle>
							<CardDescription>Surface, edge border and a soft shadow.</CardDescription>
						</CardHeader>
						<CardContent>Use it for most grouped content.</CardContent>
						<CardFooter>Updated 2 days ago</CardFooter>
					</Card>
					<Card variant="flat" as="article">
						<CardHeader>
							<CardTitle>Flat</CardTitle>
							<CardDescription>Same surface without the shadow.</CardDescription>
						</CardHeader>
						<CardContent>Good for cards nested in other surfaces.</CardContent>
						<CardFooter>Updated today</CardFooter>
					</Card>
					<Card variant="accent" as="article">
						<CardHeader>
							<CardTitle>Accent</CardTitle>
							<CardDescription>Filled with the category colour.</CardDescription>
						</CardHeader>
						<CardContent>
							<Card variant="flat">
								<CardContent>Nested cards get the light inner surface.</CardContent>
							</Card>
						</CardContent>
					</Card>
					<Card variant="ink" as="article">
						<CardHeader>
							<CardTitle>Ink</CardTitle>
							<CardDescription>Espresso background. Use at most one per view.</CardDescription>
						</CardHeader>
						<CardContent>For the one thing that should stand out.</CardContent>
						<CardFooter>Featured</CardFooter>
					</Card>
				</div>
			</div>
		</div>
	);
}
