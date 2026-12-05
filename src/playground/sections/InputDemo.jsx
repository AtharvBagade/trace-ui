import { useRef, useState } from 'react';
import { Button, Input, Textarea } from '../../components';

const grid = {
	display: 'grid',
	gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
	gap: 16,
	alignItems: 'start',
};

export default function InputDemo() {
	const focusRef = useRef(null);
	const [name, setName] = useState('Ada Lovelace');
	const [notes, setNotes] = useState('');

	return (
		<div style={grid}>
			<Input label="Project name" defaultValue="Field notes" />
			<Input label="Email" type="email" placeholder="you@example.com" hint="Used for receipts only" />
			<div style={{ display: 'grid', gap: 8 }}>
				<Input ref={focusRef} label="Focused" placeholder="Click the button below" />
				<Button size="sm" onClick={() => focusRef.current.focus()}>Focus the field</Button>
			</div>
			<Input
				label="Full name"
				required
				value={name}
				onChange={(event) => setName(event.target.value)}
				error={name.trim() ? undefined : 'Enter your name'}
				hint="Controlled; clear it to see the error"
			/>
			<Input label="Port" type="number" defaultValue="80" error="Use a port above 1024" />
			<Input label="Workspace id" defaultValue="ws_29af" hint="Set by your admin" disabled />
			<Textarea
				label="Notes"
				placeholder="Anything we should know"
				value={notes}
				onChange={(event) => setNotes(event.target.value)}
				hint={`${notes.length} characters`}
			/>
			<Textarea label="Summary" required error="Write a short summary" />
			<Textarea label="Archived notes" defaultValue="Read only while archived" disabled />
		</div>
	);
}
