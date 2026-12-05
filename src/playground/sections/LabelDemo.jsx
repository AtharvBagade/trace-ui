import { Label } from '../../components';

export default function LabelDemo() {
	return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
			<Label>Components / Navigation / Sidebar</Label>
			<Label as="p">Last updated 2 days ago</Label>
			<Label as="div">Workspace</Label>
		</div>
	);
}
