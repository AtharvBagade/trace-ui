import { IconTile } from '../../components';
import { BriefcaseIcon, ClockIcon, FileIcon, HomeIcon, ReceiptIcon, StarIcon } from '../../icons';

const colors = [
	{ color: 'apricot', label: 'Apricot', icon: <HomeIcon /> },
	{ color: 'coral', label: 'Coral', icon: <FileIcon /> },
	{ color: 'rose', label: 'Rose', icon: <StarIcon /> },
	{ color: 'lavender', label: 'Lavender', icon: <ClockIcon /> },
	{ color: 'blue', label: 'Blue', icon: <BriefcaseIcon /> },
	{ color: 'cyan', label: 'Cyan', icon: <ReceiptIcon /> },
	{ color: 'mint', label: 'Mint', icon: <HomeIcon /> },
	{ color: 'acid', label: 'Acid', icon: <FileIcon /> },
	{ color: 'caramel', label: 'Caramel', icon: <StarIcon /> },
	{ color: 'latte', label: 'Latte', icon: <ClockIcon /> },
];

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 };

export default function IconTileDemo() {
	return (
		<div style={{ display: 'grid', gap: 16 }}>
			<div style={row}>
				{colors.map((item) => (
					<IconTile key={item.color} color={item.color} label={item.label} icon={item.icon} />
				))}
			</div>
			<div style={row}>
				{colors.map((item) => (
					<IconTile key={item.color} color={item.color} size={20} label={item.label} icon={item.icon} />
				))}
			</div>
			<div style={row}>
				<IconTile icon={<FileIcon />} label="Default category colour" />
				<span style={{ '--cat': 'var(--coral)' }}>
					<IconTile icon={<FileIcon />} label="Category colour set by the parent" />
				</span>
				<IconTile icon={<ReceiptIcon />} />
				<IconTile icon={<ReceiptIcon />} size={20} />
			</div>
		</div>
	);
}
