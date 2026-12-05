import { useState } from 'react';
import { Select } from '../../components';

const regions = [
	{ value: 'eu', label: 'Europe' },
	{ value: 'us', label: 'United States' },
	{ value: 'ap', label: 'Asia Pacific' },
];

export default function SelectDemo() {
	const [region, setRegion] = useState('us');

	return (
		<div style={{ display: 'grid', gap: 20, maxWidth: 360 }}>
			<Select label="Format" options={['PDF', 'PNG', 'SVG']} defaultValue="PNG" />
			<Select
				label="Region"
				hint={`Controlled, current value: ${region}`}
				options={regions}
				value={region}
				onChange={(event) => setRegion(event.target.value)}
			/>
			<Select label="Plan" required options={['Free', 'Team', 'Enterprise']} />
			<Select
				label="Workspace"
				error="Pick a workspace you can edit"
				options={['Personal', 'Shared']}
			/>
			<Select label="Language" disabled options={['English']} />
			<Select aria-label="Sort order" options={['Newest first', 'Oldest first']} />
		</div>
	);
}
