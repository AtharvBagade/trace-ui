import { useState } from 'react';
import { Switch } from '../../components';

export default function SwitchDemo() {
	const [sync, setSync] = useState(true);
	const [terms, setTerms] = useState(false);

	return (
		<div className="playground__stack">
			<div className="playground__row">
				<Switch label="Email updates" />
				<Switch label="Dark previews" defaultChecked />
				<Switch label={`Sync files (${sync ? 'on' : 'off'})`} checked={sync} onChange={setSync} />
				<Switch label="Disabled off" disabled />
				<Switch label="Disabled on" disabled defaultChecked />
				<Switch aria-label="Notifications" defaultChecked />
			</div>

			<div>
				<p className="playground__caption">With a hint</p>
				<Switch label="Weekly digest" hint="Sent every Monday at 9:00." defaultChecked />
			</div>

			<div>
				<p className="playground__caption">Required, with an error until it is on</p>
				<Switch
					label="Accept the terms"
					required
					error={terms ? undefined : 'Turn this on to continue'}
					checked={terms}
					onChange={setTerms}
				/>
			</div>

			<div>
				<p className="playground__caption">Disabled with a hint</p>
				<Switch label="Beta features" hint="Ask an admin to enable these." disabled />
			</div>
		</div>
	);
}
