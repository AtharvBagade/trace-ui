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
	const [plan, setPlan] = useState();

	return (
		<div className="playground__stack">
			<div>
				<p className="playground__caption">Controlled, sorted by {sortOptions.find((option) => option.value === sort).label}</p>
				<Segmented aria-label="Sort by" options={sortOptions} value={sort} onChange={setSort} />
			</div>

			<div>
				<p className="playground__caption">Uncontrolled with string options</p>
				<Segmented aria-label="Range" options={['Day', 'Week', 'Month', 'Year']} defaultValue="Week" />
			</div>

			<div>
				<p className="playground__caption">One option disabled</p>
				<Segmented
					aria-label="View"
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
				<Segmented aria-label="Sort by, disabled" options={sortOptions} defaultValue="popular" disabled />
			</div>

			<div>
				<p className="playground__caption">Visible label and hint</p>
				<Segmented
					label="Density"
					hint="Applies to every table in the workspace."
					options={['Compact', 'Default', 'Comfortable']}
					defaultValue="Default"
				/>
			</div>

			<div>
				<p className="playground__caption">Required, with an error until you pick one</p>
				<Segmented
					label="Plan"
					required
					error={plan ? undefined : 'Choose an option'}
					options={['Free', 'Team', 'Enterprise']}
					value={plan}
					onChange={setPlan}
				/>
			</div>

			<div>
				<p className="playground__caption">Labelled and disabled</p>
				<Segmented
					label="Region"
					hint="Locked while a migration is running."
					options={['US', 'EU', 'APAC']}
					defaultValue="EU"
					disabled
				/>
			</div>
		</div>
	);
}
