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

function InvoicePreview() {
	return (
		<Card variant="flat" aria-hidden="true">
			<CardMeta>
				<span>Invoice</span>
				<span>#0042</span>
			</CardMeta>
			<CardMeta>
				<span>Total</span>
				<span>$1,280.00</span>
			</CardMeta>
		</Card>
	);
}

export default function CardDemo() {
	return (
		<div className="playground__stack">
			<div>
				<p className="playground__caption">Feature cards</p>
				<div className="playground__grid">
					<Card as="a" href="#card" interactive className="tu-press--lg" data-cat="mint">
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
					<Card as="a" href="#card" interactive className="tu-press--lg" data-cat="lavender">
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
				<p className="playground__caption">List rows</p>
				<div className="playground__grid">
					<Card as="a" href="#card" interactive>
						<CardHeader>
							<CardTitle>Invoices</CardTitle>
							<CardDescription>12 files</CardDescription>
						</CardHeader>
					</Card>
					<Card as="button" interactive>
						<CardHeader>
							<CardTitle>Receipts</CardTitle>
							<CardDescription>48 files</CardDescription>
						</CardHeader>
					</Card>
					<Card as="button" interactive disabled>
						<CardHeader>
							<CardTitle>Archived</CardTitle>
							<CardDescription>No files</CardDescription>
						</CardHeader>
					</Card>
				</div>
			</div>

			<div>
				<p className="playground__caption">Variants</p>
				<div className="playground__grid">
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
					<Card variant="accent" as="article" data-cat="coral">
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
