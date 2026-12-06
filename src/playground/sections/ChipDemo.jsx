import { useState } from 'react';
import { Chip } from '../../components';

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
		<div className="playground__stack">
			<div>
				<p className="playground__caption">Filters</p>
				<div className="playground__row" role="group" aria-label="Filter files">
					{filters.map((filter) => (
						<Chip key={filter} selected={active.includes(filter)} onClick={() => toggle(filter)}>
							{filter}
						</Chip>
					))}
				</div>
			</div>
			<div>
				<p className="playground__caption">Danger and disabled</p>
				<div className="playground__row">
					<Chip tone="danger" selected={errorsOnly} onClick={() => setErrorsOnly(!errorsOnly)}>
						Errors only
					</Chip>
					<Chip disabled>Disabled</Chip>
					<Chip selected disabled>Disabled and selected</Chip>
				</div>
			</div>
		</div>
	);
}
