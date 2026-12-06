import { forwardRef, useId, useRef, useState } from 'react';
import { Button } from '../Button';
import { Input, Textarea } from '../Input';
import { Select } from '../Select';
import { Switch } from '../Switch';
import { Segmented } from '../Segmented';
import './ConfigForm.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function resolveRule(rule, values) {
	return typeof rule === 'function' ? Boolean(rule(values)) : Boolean(rule);
}

function errorFor(field, value, required, values) {
	const isEmpty = field.type === 'switch' ? value !== true : value === undefined || value === null || String(value).trim() === '';

	if (isEmpty) {
		if (!required) {
			return undefined;
		}
		if (field.type === 'switch') {
			return 'Turn this on to continue';
		}
		if (field.type === 'select' || field.type === 'segmented') {
			return 'Choose an option';
		}
		return 'This field is required';
	}

	if (field.type === 'email' && !EMAIL_PATTERN.test(String(value).trim())) {
		return 'Enter a valid email address';
	}

	if (field.type === 'number') {
		if (field.min !== undefined && value < field.min) {
			return `Use ${field.min} or more`;
		}
		if (field.max !== undefined && value > field.max) {
			return `Use ${field.max} or less`;
		}
	} else if (typeof value === 'string') {
		if (field.min !== undefined && value.length < field.min) {
			return `Use at least ${field.min} characters`;
		}
		if (field.max !== undefined && value.length > field.max) {
			return `Use at most ${field.max} characters`;
		}
	}

	if (field.validate) {
		return field.validate(value, values) || undefined;
	}
	return undefined;
}

// Rules are resolved from the current values on every render, so a field that depends on another
// field's value updates as soon as that value changes.
function resolveGroups(groups, values) {
	return groups.map((group) => {
		const sectionDisabled = resolveRule(group.disabled, values);
		const sectionHidden = resolveRule(group.hidden, values);
		const fields = (group.fields || []).map((field) => {
			const disabled = sectionDisabled || resolveRule(field.disabled, values);
			const hidden = sectionHidden || resolveRule(field.hidden, values);
			const required = resolveRule(field.required, values);
			const active = !disabled && !hidden;
			let value = values[field.name];
			if (value === undefined && field.type === 'switch') {
				value = false;
			} else if (value === undefined && field.type !== 'number') {
				value = '';
			}
			return {
				field,
				value,
				disabled,
				hidden,
				required,
				active,
				error: active ? errorFor(field, value, required, values) : undefined,
			};
		});
		return { group, disabled: sectionDisabled, hidden: sectionHidden, fields };
	});
}

/**
 * Form rendered from a field or section config, built from Input, Textarea, Select, Segmented, Switch and Button.
 * Pass either `fields` (one flat grid) or `sections` (each a `<fieldset>` with its own grid), not both.
 * `ref` and every other prop go on the `<form>`.
 *
 * FieldConfig: `name`, `type` ('text'|'email'|'number'|'password'|'textarea'|'select'|'segmented'|'switch'),
 * `label`, `hint`, `placeholder`, `width` ('half'|'full' = 'full'), `required`, `optional`, `disabled`, `hidden`,
 * `min`, `max`, `options`, `validate(value, values) => string|undefined`.
 * Number fields hold a number, or `undefined` when empty; give their `initialValues` as numbers.
 * `required`, `disabled` and `hidden` take `boolean | (values) => boolean`. `min`/`max` bound a number field's
 * value and a text field's length.
 *
 * SectionConfig: `id`, `title`, `description`, `disabled`, `hidden`, `fields`. A section's `disabled`/`hidden`
 * applies to every field in it.
 *
 * Disabled and hidden fields keep their value in state but are not validated and are left out of `onSubmit`.
 *
 * @param {object} props
 * @param {object[]} [props.fields] Flat list of FieldConfig.
 * @param {object[]} [props.sections] List of SectionConfig.
 * @param {object} [props.initialValues={}] Starting values by field name; Reset restores them.
 * @param {(values: object) => void} [props.onSubmit] Called with the active fields' values, only when valid.
 * @param {string} [props.submitLabel='Submit']
 * @param {string} [props.className='']
 */
export const ConfigForm = forwardRef(function ConfigForm(
	{ fields, sections, initialValues = {}, onSubmit, submitLabel = 'Submit', className = '', ...rest },
	ref
) {
	const formId = useId();
	const [values, setValues] = useState(initialValues);
	const [attempted, setAttempted] = useState(false);
	const [submitted, setSubmitted] = useState(false);
	const controlRefs = useRef({});

	const isFlat = !sections;
	const groups = resolveGroups(isFlat ? [{ id: 'fields', fields: fields || [] }] : sections, values);
	const invalidFields = groups.flatMap((group) => group.fields).filter((state) => state.error);

	const setValue = (name, value) => {
		setValues((current) => ({ ...current, [name]: value }));
		setSubmitted(false);
	};

	const handleSubmit = (event) => {
		event.preventDefault();
		setAttempted(true);

		if (invalidFields.length > 0) {
			setSubmitted(false);
			const node = controlRefs.current[invalidFields[0].field.name];
			// Segmented's ref is its radiogroup; focus the radio that holds the tab stop.
			const target = node && node.getAttribute('role') === 'radiogroup' ? node.querySelector('[tabindex="0"]') : node;
			if (target) {
				target.focus();
			}
			return;
		}

		const submittedValues = {};
		groups.forEach((group) => {
			group.fields.forEach((state) => {
				if (state.active) {
					submittedValues[state.field.name] = state.value;
				}
			});
		});
		setSubmitted(true);
		if (onSubmit) {
			onSubmit(submittedValues);
		}
	};

	const handleReset = () => {
		setValues(initialValues);
		setAttempted(false);
		setSubmitted(false);
	};

	let status = 'idle';
	let statusText = 'Ready';
	if (attempted && invalidFields.length > 0) {
		status = 'danger';
		statusText = invalidFields.length === 1 ? '1 field needs attention' : `${invalidFields.length} fields need attention`;
	} else if (submitted) {
		status = 'success';
		statusText = 'Submitted';
	}

	const renderField = (state) => {
		const { field, value, disabled, required } = state;
		const error = attempted ? state.error : undefined;
		const controlId = `${formId}-${field.name}`;
		const hintId = `${controlId}-hint`;
		const errorId = `${controlId}-error`;
		const setRef = (node) => {
			controlRefs.current[field.name] = node;
		};
		const label = (
			<>
				{field.label}
				{field.optional && !required && <span className="tu-config-form__optional">Optional</span>}
			</>
		);

		if (field.type === 'textarea') {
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
					onChange={(event) => setValue(field.name, event.target.value)}
				/>
			);
		}

		if (field.type === 'select') {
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
					options={[{ value: '', label: field.placeholder || 'Choose one' }, ...(field.options || [])]}
					value={value}
					onChange={(event) => setValue(field.name, event.target.value)}
				/>
			);
		}

		if (field.type === 'segmented' || field.type === 'switch') {
			const labelId = `${controlId}-label`;
			let describedBy;
			if (error) {
				describedBy = errorId;
			} else if (field.hint) {
				describedBy = hintId;
			}
			const markers = (
				<>
					{required && <span className="tu-config-form__required" aria-hidden="true">*</span>}
					{field.optional && !required && <span className="tu-config-form__optional">Optional</span>}
				</>
			);

			return (
				<div className="tu-config-form__group">
					{field.type === 'segmented' ? (
						<>
							<span id={labelId} className="tu-config-form__label">
								{field.label}
								{markers}
							</span>
							<Segmented
								ref={setRef}
								options={field.options || []}
								value={value}
								onChange={(next) => setValue(field.name, next)}
								disabled={disabled}
								aria-labelledby={labelId}
								aria-describedby={describedBy}
								aria-required={required || undefined}
								aria-invalid={error ? true : undefined}
							/>
						</>
					) : (
						<Switch
							ref={setRef}
							id={controlId}
							checked={value === true}
							onChange={(next) => setValue(field.name, next)}
							disabled={disabled}
							label={<>{field.label}{markers}</>}
							aria-describedby={describedBy}
							aria-invalid={error ? true : undefined}
						/>
					)}
					{error ? (
						<p id={errorId} className="tu-config-form__error">{error}</p>
					) : field.hint && (
						<p id={hintId} className="tu-config-form__hint">{field.hint}</p>
					)}
				</div>
			);
		}

		return (
			<Input
				ref={setRef}
				id={controlId}
				name={field.name}
				type={field.type || 'text'}
				label={label}
				hint={field.hint}
				error={error}
				required={required}
				disabled={disabled}
				placeholder={field.placeholder}
				min={field.type === 'number' ? field.min : undefined}
				max={field.type === 'number' ? field.max : undefined}
				value={value ?? ''}
				onChange={(event) => {
					// Number fields hold real numbers so rules, validate and onSubmit all see the same type.
					// The browser reports '' for an empty or unparsable number input; store that as undefined.
					if (field.type === 'number') {
						setValue(field.name, event.target.value === '' ? undefined : Number(event.target.value));
					} else {
						setValue(field.name, event.target.value);
					}
				}}
			/>
		);
	};

	const renderGrid = (group) => (
		<div className="tu-config-form__grid">
			{group.fields.filter((state) => !state.hidden).map((state) => (
				<div
					key={state.field.name}
					className="tu-config-form__cell"
					data-width={state.field.width || 'full'}
					data-disabled={(state.disabled && !group.disabled) || undefined}
				>
					{renderField(state)}
				</div>
			))}
		</div>
	);

	return (
		<form ref={ref} noValidate className={`tu-config-form ${className}`.trim()} onSubmit={handleSubmit} {...rest}>
			{isFlat ? renderGrid(groups[0]) : groups.filter((group) => !group.hidden).map((group) => {
				const descriptionId = `${formId}-${group.group.id}-description`;
				return (
					<fieldset
						key={group.group.id}
						className="tu-config-form__section"
						disabled={group.disabled}
						data-disabled={group.disabled || undefined}
						aria-describedby={group.group.description ? descriptionId : undefined}
					>
						<legend className="tu-config-form__legend">{group.group.title}</legend>
						{group.group.description && (
							<p id={descriptionId} className="tu-config-form__description">{group.group.description}</p>
						)}
						{renderGrid(group)}
					</fieldset>
				);
			})}
			<div className="tu-config-form__actions">
				<Button type="submit" variant="primary">{submitLabel}</Button>
				<Button variant="ghost" onClick={handleReset}>Reset</Button>
				<p className="tu-config-form__status" data-status={status} role="status">
					<span className="tu-config-form__dot" aria-hidden="true" />
					{statusText}
				</p>
			</div>
		</form>
	);
});
