import { useState } from 'react';
import { Switch } from '../../components';

export default function SwitchDemo() {
	const [sync, setSync] = useState(true);

	return (
		<div className="playground__row">
			<Switch label="Email updates" />
			<Switch label="Dark previews" defaultChecked />
			<Switch label={`Sync files (${sync ? 'on' : 'off'})`} checked={sync} onChange={setSync} />
			<Switch label="Disabled off" disabled />
			<Switch label="Disabled on" disabled defaultChecked />
			<Switch aria-label="Notifications" defaultChecked />
		</div>
	);
}
