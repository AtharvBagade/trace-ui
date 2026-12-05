import { useState } from 'react';
import { Accordion, IconTile } from '../../components';
import { BriefcaseIcon, FileIcon, ReceiptIcon } from '../../icons';

const stackStyle = { display: 'grid', gap: 32, maxWidth: 640 };
const groupStyle = { display: 'grid', gap: 12 };
const captionStyle = { fontSize: 12.5, fontWeight: 600, color: 'var(--ink-3)' };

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
		<div style={stackStyle}>
			<div style={groupStyle}>
				<p style={captionStyle}>Contained, single, first row open</p>
				<Accordion items={faqItems} defaultOpen={['storage']} />
			</div>

			<div style={groupStyle}>
				<p style={captionStyle}>Contained, multiple, all closed</p>
				<Accordion items={faqItems} type="multiple" />
			</div>

			<div style={groupStyle}>
				<p style={captionStyle}>Separate, multiple, with icon tiles</p>
				<Accordion
					items={documentItems}
					variant="separate"
					type="multiple"
					defaultOpen={['invoices']}
					onChange={setOpenIds}
				/>
				<p style={captionStyle}>Open: {openIds.length > 0 ? openIds.join(', ') : 'none'}</p>
			</div>

			<div style={groupStyle}>
				<p style={captionStyle}>Separate, single, without icons</p>
				<Accordion items={faqItems} variant="separate" />
			</div>
		</div>
	);
}
