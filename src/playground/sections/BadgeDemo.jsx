import { Badge } from '../../components';

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 };
const stack = { display: 'grid', gap: 16 };

const pastels = [
	{ color: 'apricot', label: 'Apricot' },
	{ color: 'coral', label: 'Coral' },
	{ color: 'rose', label: 'Rose' },
	{ color: 'lavender', label: 'Lavender' },
	{ color: 'blue', label: 'Blue' },
	{ color: 'cyan', label: 'Cyan' },
	{ color: 'mint', label: 'Mint' },
	{ color: 'acid', label: 'Acid' },
];

export default function BadgeDemo() {
	return (
		<div style={stack}>
			<div style={row}>
				<Badge>Neutral</Badge>
				<Badge>12 files</Badge>
			</div>
			<div style={row}>
				<Badge tone="status" status="success">Synced</Badge>
				<Badge tone="status" status="warning">Pending review</Badge>
				<Badge tone="status" status="danger">Failed</Badge>
			</div>
			<div style={row}>
				{pastels.map(({ color, label }) => (
					<Badge key={color} tone="pastel" color={color}>{label}</Badge>
				))}
			</div>
		</div>
	);
}
