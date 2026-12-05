import { useState } from 'react';
import { Accordion, BriefcaseIcon, FileIcon, IconTile, ReceiptIcon } from '../../components';

const faqItems = [
	{
		id: 'storage',
		title: 'Where are my files stored?',
		meta: 'Privacy',
		content: 'Files stay on your device. Nothing is uploaded unless you turn on sync.',
	},
	{
		id: 'formats',
		title: 'Which formats can I open?',
		meta: 'Files',
		content: 'PDF, PNG, JPEG and plain text. Other formats open as a download.',
	},
	{
		id: 'offline',
		title: 'Does it work offline?',
		content: 'Yes. Everything runs in your browser, so a connection is only needed to sync.',
	},
];

const documentItems = [
	{
		id: 'invoices',
		title: 'Invoices',
		icon: <IconTile icon={<ReceiptIcon />} color="coral" />,
		content: 'Twelve invoices from the last quarter, sorted by due date.',
	},
	{
		id: 'contracts',
		title: 'Contracts',
		icon: <IconTile icon={<BriefcaseIcon />} color="blue" />,
		content: 'Signed agreements and their renewal dates.',
	},
	{
		id: 'notes',
		title: 'Notes',
		icon: <IconTile icon={<FileIcon />} color="mint" />,
		content: 'Loose notes that are not filed under a project yet.',
	},
];

export default function AccordionDemo() {
	const [openIds, setOpenIds] = useState(['invoices']);

	return (
		<div className="playground__stack">
			<div>
				<p className="playground__caption">Contained, single, first row open</p>
				<Accordion items={faqItems} defaultOpen={['storage']} />
			</div>

			<div>
				<p className="playground__caption">Contained, multiple, all closed</p>
				<Accordion items={faqItems} type="multiple" />
			</div>

			<div>
				<p className="playground__caption">
					Separate, multiple, with icon tiles (open: {openIds.length > 0 ? openIds.join(', ') : 'none'})
				</p>
				<Accordion
					items={documentItems}
					variant="separate"
					type="multiple"
					defaultOpen={['invoices']}
					onChange={setOpenIds}
				/>
			</div>

			<div>
				<p className="playground__caption">Separate, single, without icons</p>
				<Accordion items={faqItems} variant="separate" />
			</div>
		</div>
	);
}
