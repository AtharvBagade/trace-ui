import { useState } from 'react';
import { Segmented } from '../../components';

const sortOptions = [
	{ value: 'recommended', label: 'Recommended' },
	{ value: 'popular', label: 'Popular' },
	{ value: 'recent', label: 'Recently used' },
	{ value: 'az', label: 'A–Z' },
];

export default function SegmentedDemo() {
	const [sort, setSort] = useState('recommended');

	return (
		<div className="playground__stack">
			<div>
				<p className="playground__caption">Controlled, sorted by {sortOptions.find((option) => option.value === sort).label}</p>
				<Segmented label="Sort by" options={sortOptions} value={sort} onChange={setSort} />
			</div>

			<div>
				<p className="playground__caption">Uncontrolled with string options</p>
				<Segmented label="Range" options={['Day', 'Week', 'Month', 'Year']} defaultValue="Week" />
			</div>

			<div>
				<p className="playground__caption">One option disabled</p>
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

			<div>
				<p className="playground__caption">Whole group disabled</p>
				<Segmented label="Sort by, disabled" options={sortOptions} defaultValue="popular" disabled />
			</div>
		</div>
	);
}
