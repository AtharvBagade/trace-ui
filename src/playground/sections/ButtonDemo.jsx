import { Button, PlusIcon, ChevronRightIcon } from '../../components';

export default function ButtonDemo() {
	return (
		<div className="playground__stack">
			<div>
				<p className="playground__caption">Variants</p>
				<div className="playground__row">
					<Button variant="primary">Primary</Button>
					<Button>Secondary</Button>
					<Button variant="ghost">Ghost</Button>
					<Button variant="cat">Cat</Button>
				</div>
			</div>
			<div>
				<p className="playground__caption">Sizes</p>
				<div className="playground__stack">
					<div className="playground__row">
						<Button variant="primary" size="sm">Small</Button>
						<Button variant="primary">Medium</Button>
						<Button variant="primary" size="lg">Large</Button>
					</div>
					<div className="playground__row">
						<Button size="sm">Small</Button>
						<Button>Medium</Button>
						<Button size="lg">Large</Button>
					</div>
				</div>
			</div>
			<div>
				<p className="playground__caption">With icons</p>
				<div className="playground__row">
					<Button variant="primary" leadingIcon={<PlusIcon />}>New file</Button>
					<Button trailingIcon={<ChevronRightIcon />}>Continue</Button>
					<Button variant="ghost" leadingIcon={<PlusIcon />}>Add row</Button>
					<Button variant="cat" size="lg" trailingIcon={<ChevronRightIcon />}>Get started</Button>
				</div>
			</div>
			<div>
				<p className="playground__caption">Disabled</p>
				<div className="playground__row">
					<Button variant="primary" disabled>Primary</Button>
					<Button disabled>Secondary</Button>
					<Button variant="ghost" disabled>Ghost</Button>
					<Button variant="cat" disabled>Cat</Button>
				</div>
			</div>
		</div>
	);
}
