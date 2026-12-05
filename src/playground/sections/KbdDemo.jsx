import { Kbd, Label } from '../../components';

export default function KbdDemo() {
	return (
		<div className="playground__stack">
			<div className="playground__row">
				<Label>Search</Label>
				<Kbd keys={['⌘', 'K']} />
			</div>
			<div className="playground__row">
				<Label>New line</Label>
				<Kbd keys={['Shift', 'Enter']} />
			</div>
			<div className="playground__row">
				<Label>Close</Label>
				<Kbd keys={['Esc']} />
			</div>
		</div>
	);
}
