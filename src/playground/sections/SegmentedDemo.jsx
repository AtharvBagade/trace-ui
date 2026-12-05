import { useState } from 'react';
import { Segmented } from '../../components';

const sortOptions = [
	{ value: 'recommended', label: 'Recommended' },
	{ value: 'popular', label: 'Popular' },
	{ value: 'recent', label: 'Recently used' },
	{ value: 'az', label: 'A–Z' },
];

const stackStyle = { display: 'grid', gap: 24, justifyItems: 'start' };
const rowStyle = { display: 'grid', gap: 8, justifyItems: 'start', maxWidth: '100%' };
const captionStyle = { fontSize: 12.5, fontWeight: 600, color: 'var(--ink-3)' };

export default function SegmentedDemo() {
	const [sort, setSort] = useState('recommended');

	return (
		<div style={stackStyle}>
			<div style={rowStyle}>
				<span style={captionStyle}>Controlled, sorted by {sortOptions.find((option) => option.value === sort).label}</span>
				<Segmented label="Sort by" options={sortOptions} value={sort} onChange={setSort} />
			</div>

			<div style={rowStyle}>
				<span style={captionStyle}>Uncontrolled with string options</span>
				<Segmented label="Range" options={['Day', 'Week', 'Month', 'Year']} defaultValue="Week" />
			</div>

			<div style={rowStyle}>
				<span style={captionStyle}>One option disabled</span>
				<Segmented
					label="View"
					options={[
						{ value: 'grid', label: 'Grid' },
						{ value: 'list', label: 'List' },
						{ value: 'board', label: 'Board', disabled: true },
					]}
					defaultValue="grid"
				/>
			</div>

			<div style={rowStyle}>
				<span style={captionStyle}>Whole group disabled</span>
				<Segmented label="Sort by, disabled" options={sortOptions} defaultValue="popular" disabled />
			</div>
		</div>
	);
}
