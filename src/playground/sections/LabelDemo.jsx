import { Label } from '../../components';

export default function LabelDemo() {
	return (
		<div className="playground__stack">
			<Label>Components / Navigation / Sidebar</Label>
			<Label as="p">Last updated 2 days ago</Label>
			<Label as="div">Workspace</Label>
		</div>
	);
}
