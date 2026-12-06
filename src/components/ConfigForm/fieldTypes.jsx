import { Input, Textarea } from '../Input';
import { Select } from '../Select';
import { Switch } from '../Switch';
import { Segmented } from '../Segmented';
import { validators } from './validators';

function isBlank(value) {
	const text = value === undefined || value === null ? '' : String(value).trim();
	return text === '';
}

function isMissing(value) {
	return value === undefined;
}

function isOff(value) {
	return value !== true;
}

// Shared by text, email and password: the field type doubles as the <input type>.
function renderTextInput({ setRef, controlId, field, label, error, required, disabled, value, setValue }) {
	return (
		<Input
			ref={setRef}
			id={controlId}
			name={field.name}
			type={field.type}
			label={label}
			hint={field.hint}
			error={error}
			required={required}
			disabled={disabled}
			placeholder={field.placeholder}
			value={value}
			onChange={(event) => setValue(event.target.value)}
		/>
	);
}

function renderNumberInput({ setRef, controlId, field, label, error, required, disabled, value, setValue }) {
	return (
		<Input
			ref={setRef}
			id={controlId}
			name={field.name}
			type="number"
			label={label}
			hint={field.hint}
			error={error}
			required={required}
			disabled={disabled}
			placeholder={field.placeholder}
			min={field.min}
			max={field.max}
			value={value ?? ''}
			// Number fields hold real numbers so rules, validators and onSubmit all see the same type.
			// The browser reports '' for an empty or unparsable number input; store that as undefined.
			onChange={(event) => setValue(event.target.value === '' ? undefined : Number(event.target.value))}
		/>
	);
}

function renderTextarea({ setRef, controlId, field, label, error, required, disabled, value, setValue }) {
	return (
		<Textarea
			ref={setRef}
			id={controlId}
			name={field.name}
			label={label}
			hint={field.hint}
			error={error}
			required={required}
			disabled={disabled}
			placeholder={field.placeholder}
			value={value}
			onChange={(event) => setValue(event.target.value)}
		/>
	);
}

function renderSelect({ setRef, controlId, field, label, error, required, disabled, value, setValue }) {
	const options = [{ value: '', label: field.placeholder || 'Choose one' }, ...(field.options || [])];

	return (
		<Select
			ref={setRef}
			id={controlId}
			name={field.name}
			label={label}
			hint={field.hint}
			error={error}
			required={required}
			disabled={disabled}
			options={options}
			value={value}
			onChange={(event) => setValue(event.target.value)}
		/>
	);
}

function renderSegmented({ setRef, field, label, error, required, disabled, value, setValue }) {
	return (
		<Segmented
			ref={setRef}
			label={label}
			hint={field.hint}
			error={error}
			required={required}
			disabled={disabled}
			options={field.options || []}
			value={value}
			onChange={setValue}
		/>
	);
}

function renderSwitch({ setRef, controlId, field, label, error, required, disabled, value, setValue }) {
	return (
		<Switch
			ref={setRef}
			id={controlId}
			label={label}
			hint={field.hint}
			error={error}
			required={required}
			disabled={disabled}
			checked={value === true}
			onChange={setValue}
		/>
	);
}

const fieldTypes = {
	text: {
		emptyValue: '',
		isEmpty: isBlank,
		requiredMessage: 'This field is required',
		validators: [validators.minLength, validators.maxLength],
		render: renderTextInput,
	},
	email: {
		emptyValue: '',
		isEmpty: isBlank,
		requiredMessage: 'This field is required',
		validators: [validators.email, validators.minLength, validators.maxLength],
		render: renderTextInput,
	},
	password: {
		emptyValue: '',
		isEmpty: isBlank,
		requiredMessage: 'This field is required',
		validators: [validators.minLength, validators.maxLength],
		render: renderTextInput,
	},
	number: {
		emptyValue: undefined,
		isEmpty: isMissing,
		requiredMessage: 'This field is required',
		validators: [validators.minValue, validators.maxValue],
		render: renderNumberInput,
	},
	textarea: {
		emptyValue: '',
		isEmpty: isBlank,
		requiredMessage: 'This field is required',
		validators: [validators.minLength, validators.maxLength],
		render: renderTextarea,
	},
	select: {
		emptyValue: '',
		isEmpty: isBlank,
		requiredMessage: 'Choose an option',
		validators: [],
		render: renderSelect,
	},
	segmented: {
		emptyValue: '',
		isEmpty: isBlank,
		requiredMessage: 'Choose an option',
		validators: [],
		render: renderSegmented,
	},
	switch: {
		emptyValue: false,
		isEmpty: isOff,
		requiredMessage: 'Turn this on to continue',
		validators: [],
		render: renderSwitch,
	},
};

export function fieldTypeFor(field) {
	const typeName = field.type ?? 'text';
	const type = fieldTypes[typeName];
	if (!type) {
		const known = Object.keys(fieldTypes).join(', ');
		throw new Error(`ConfigForm: field "${field.name}" has unknown type "${typeName}". Use one of: ${known}.`);
	}
	return type;
}
