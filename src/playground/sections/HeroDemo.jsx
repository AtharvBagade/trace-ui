import { Hero, SectionHeader, Badge, Button } from '../../components';
import { BriefcaseIcon, ReceiptIcon } from '../../icons';

export default function HeroDemo() {
	return (
		<div style={{ display: 'grid', gap: '48px' }}>
			<Hero
				index="02"
				eyebrow="Category"
				title="Business tools"
				lead="Invoices, receipts and quotes. Fill in a form, preview the result and download it. Runs in your browser."
				icon={<BriefcaseIcon />}
			>
				<Badge tone="neutral">6 tools</Badge>
				<Badge tone="status" status="success">Runs in your browser</Badge>
				<Badge tone="pastel" color="mint">Free</Badge>
			</Hero>

			<Hero
				title="Receipts"
				lead="A hero with a coral tint, no eyebrow and no badges."
				icon={<ReceiptIcon />}
				style={{ '--cat': 'var(--coral)' }}
			/>

			<Hero title="Title only" />

			<div>
				<SectionHeader
					title="Featured"
					action={<Button variant="ghost" size="sm">View all</Button>}
				/>
				<SectionHeader as="h3" title="Recently used" />
			</div>
		</div>
	);
}
