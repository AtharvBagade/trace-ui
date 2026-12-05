import { IconTile, BriefcaseIcon, ClockIcon, FileIcon, HomeIcon, ReceiptIcon, StarIcon } from '../../components';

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

export default function IconTileDemo() {
	return (
		<div className="playground__stack">
			<div>
				<p className="playground__caption">Size 32</p>
				<div className="playground__row">
					{colors.map((item) => (
						<IconTile key={item.color} color={item.color} label={item.label} icon={item.icon} />
					))}
				</div>
			</div>
			<div>
				<p className="playground__caption">Size 20</p>
				<div className="playground__row">
					{colors.map((item) => (
						<IconTile key={item.color} color={item.color} size={20} label={item.label} icon={item.icon} />
					))}
				</div>
			</div>
			<div>
				<p className="playground__caption">Category colour, and decorative tiles without a label</p>
				<div className="playground__row">
					<IconTile icon={<FileIcon />} label="Default category colour" />
					<div className="playground__row" data-cat="coral">
						<IconTile icon={<FileIcon />} label="Category colour set by the parent" />
					</div>
					<IconTile icon={<ReceiptIcon />} />
					<IconTile icon={<ReceiptIcon />} size={20} />
				</div>
			</div>
		</div>
	);
}
