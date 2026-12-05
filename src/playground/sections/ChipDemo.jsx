import { useState } from 'react';
import { Chip } from '../../components';

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 };
const stack = { display: 'grid', gap: 16 };

const filters = ['All files', 'Documents', 'Receipts', 'Images', 'Shared with me'];

export default function ChipDemo() {
	const [active, setActive] = useState(['All files']);
	const [errorsOnly, setErrorsOnly] = useState(false);

	const toggle = (filter) => {
		setActive((current) => (
			current.includes(filter) ? current.filter((item) => item !== filter) : [...current, filter]
		));
	};

	return (
		<div style={stack}>
			<div style={row} role="group" aria-label="Filter files">
				{filters.map((filter) => (
					<Chip key={filter} selected={active.includes(filter)} onClick={() => toggle(filter)}>
						{filter}
					</Chip>
				))}
			</div>
			<div style={row}>
				<Chip tone="danger" selected={errorsOnly} onClick={() => setErrorsOnly(!errorsOnly)}>
					Errors only
				</Chip>
				<Chip disabled>Disabled</Chip>
				<Chip selected disabled>Disabled and selected</Chip>
			</div>
		</div>
	);
}
