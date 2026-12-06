import { useState } from 'react';
import { Card, CardContent, ConfigForm, Textarea } from '../../components';

const invoiceClientSections = [
	{
		id: 'client',
		title: 'Client',
		description: 'Who the invoice is addressed to.',
		fields: [
			{ name: 'clientType', type: 'segmented', label: 'Client type', options: ['Individual', 'Business'], required: true },
			{ name: 'name', type: 'text', label: 'Contact name', width: 'half', required: true, max: 80 },
			{ name: 'email', type: 'email', label: 'Email', width: 'half', required: true, placeholder: 'billing@example.com' },
			{
				name: 'company',
				type: 'text',
				label: 'Company',
				width: 'half',
				required: (values) => values.clientType === 'Business',
				disabled: (values) => values.clientType !== 'Business',
				hint: 'Required for business clients',
			},
			{
				name: 'vatNumber',
				type: 'text',
				label: 'VAT number',
				width: 'half',
				optional: true,
				hidden: (values) => values.clientType !== 'Business',
				validate: (value) => (/^[A-Z]{2}[0-9A-Z]{2,12}$/.test(value) ? undefined : 'Start with a two-letter country code, e.g. DE123456789'),
			},
		],
	},
	{
		id: 'billing',
		title: 'Billing',
		description: 'Currency, terms and how often to send it.',
		fields: [
			{ name: 'currency', type: 'select', label: 'Currency', width: 'half', required: true, options: ['USD', 'EUR', 'GBP', 'INR'] },
			{ name: 'terms', type: 'number', label: 'Payment terms (days)', width: 'half', required: true, min: 0, max: 90 },
			{ name: 'recurring', type: 'switch', label: 'Recurring invoice', hint: 'Send a new invoice on a schedule', width: 'half' },
			{
				name: 'every',
				type: 'segmented',
				label: 'Every',
				width: 'half',
				options: ['Week', 'Month', 'Quarter'],
				disabled: (values) => !values.recurring,
				required: (values) => Boolean(values.recurring),
			},
			{ name: 'notes', type: 'textarea', label: 'Notes', optional: true, max: 280, placeholder: 'Shown at the bottom of the invoice' },
		],
	},
	{
		id: 'portal',
		title: 'Client portal',
		description: 'Let the client view and pay invoices online. Available on the Team plan.',
		disabled: true,
		fields: [
			{ name: 'portalEmail', type: 'email', label: 'Portal login', width: 'half', required: true },
			{ name: 'reminders', type: 'switch', label: 'Send payment reminders', width: 'half' },
		],
	},
];

const invoiceClientInitialValues = {
	clientType: 'Individual',
	currency: 'USD',
	terms: 14,
	recurring: false,
	reminders: true,
};

const configSource = JSON.stringify(
	invoiceClientSections,
	(key, value) => (typeof value === 'function' ? value.toString() : value),
	2
);

export default function ConfigFormDemo() {
	const [submitted, setSubmitted] = useState(null);

	return (
		<div className="playground__stack">
			<div>
				<p className="playground__caption">
					Sections; Company is required and enabled only for business clients, VAT number is hidden otherwise,
					Every is enabled and required by Recurring, and the portal section is disabled
				</p>
				<div className="playground__columns">
					<Card>
						<CardContent>
							<ConfigForm
								sections={invoiceClientSections}
								initialValues={invoiceClientInitialValues}
								submitLabel="Save client"
								onSubmit={setSubmitted}
							/>
						</CardContent>
					</Card>

					<div className="playground__stack">
						<Textarea label="Config" readOnly rows={14} value={configSource} />
						<Textarea
							label="Last submitted values"
							readOnly
							rows={14}
							value={submitted ? JSON.stringify(submitted, null, 2) : 'Nothing submitted yet'}
						/>
					</div>
				</div>
			</div>

			<div>
				<p className="playground__caption">
					Flat fields; Project name has custom messages, Slug runs two validators and shows only the first failure
				</p>
				<Card>
					<CardContent>
						<ConfigForm
							fields={[
								{
									name: 'project',
									type: 'text',
									label: 'Project name',
									width: 'half',
									required: true,
									min: 3,
									messages: { required: 'Name the project', min: 'Use at least 3 characters for the name' },
								},
								{
									name: 'slug',
									type: 'text',
									label: 'Slug',
									width: 'half',
									optional: true,
									validate: [
										(value) => (/^[a-z0-9-]+$/.test(value) ? undefined : 'Use lowercase letters, numbers and dashes'),
										(value) => (value.startsWith('-') || value.endsWith('-') ? 'Don’t start or end with a dash' : undefined),
									],
								},
								{ name: 'password', type: 'password', label: 'Access password', width: 'half', required: true, min: 8 },
								{ name: 'visibility', type: 'segmented', label: 'Visibility', width: 'half', options: ['Private', 'Team', 'Public'] },
							]}
							initialValues={{ visibility: 'Private' }}
						/>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
