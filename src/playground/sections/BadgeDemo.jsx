import { Badge } from '../../components';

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
		<div className="playground__stack">
			<div>
				<p className="playground__caption">Neutral</p>
				<div className="playground__row">
					<Badge>Neutral</Badge>
					<Badge>12 files</Badge>
				</div>
			</div>
			<div>
				<p className="playground__caption">Status</p>
				<div className="playground__row">
					<Badge tone="status" status="success">Synced</Badge>
					<Badge tone="status" status="warning">Pending review</Badge>
					<Badge tone="status" status="danger">Failed</Badge>
				</div>
			</div>
			<div>
				<p className="playground__caption">Pastel</p>
				<div className="playground__row">
					{pastels.map(({ color, label }) => (
						<Badge key={color} tone="pastel" color={color}>{label}</Badge>
					))}
				</div>
			</div>
		</div>
	);
}
