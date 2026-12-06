import { useState } from 'react';
import { SearchTrigger } from '../../components';

export default function SearchTriggerDemo() {
	const [openCount, setOpenCount] = useState(0);
	const [openedAt, setOpenedAt] = useState(null);

	const handleOpen = () => {
		setOpenCount((count) => count + 1);
		setOpenedAt(new Date().toLocaleTimeString());
	};

	return (
		<div className="playground__stack">
			<div className="playground__grid">
				<div>
					<p className="playground__caption">Default</p>
					<SearchTrigger onOpen={handleOpen} aria-haspopup="dialog" />
				</div>
				<div>
					<p className="playground__caption">Custom placeholder</p>
					<SearchTrigger placeholder="Search invoices and receipts" onOpen={handleOpen} aria-haspopup="dialog" />
				</div>
				<div>
					<p className="playground__caption">Disabled</p>
					<SearchTrigger onOpen={handleOpen} disabled />
				</div>
			</div>
			<p className="playground__caption" aria-live="polite">
				{openedAt ? `Opened ${openCount} ${openCount === 1 ? 'time' : 'times'}, last at ${openedAt}` : 'Not opened yet'}
			</p>
		</div>
	);
}
