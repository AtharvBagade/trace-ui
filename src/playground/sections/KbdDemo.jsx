import { Kbd, Label } from '../../components';

export default function KbdDemo() {
	return (
		<div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 24 }}>
			<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
				<Label>Search</Label>
				<Kbd keys={['⌘', 'K']} />
			</div>
			<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
				<Label>New line</Label>
				<Kbd keys={['Shift', 'Enter']} />
			</div>
			<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
				<Label>Close</Label>
				<Kbd keys={['Esc']} />
			</div>
		</div>
	);
}
