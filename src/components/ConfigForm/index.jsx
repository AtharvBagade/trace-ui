import { forwardRef, useId, useRef, useState } from 'react';
import { Button } from '../Button';
import { fieldTypeFor } from './fieldTypes';
import './ConfigForm.css';

export { validators } from './validators';

function resolveRule(rule, values) {
	return typeof rule === 'function' ? Boolean(rule(values)) : Boolean(rule);
}

// The type's own validators run first, then the field's `validate`; the first message wins and nothing after it runs.
function errorFor(field, type, value, required, values) {
	if (type.isEmpty(value)) {
		return required ? field.messages?.required ?? type.requiredMessage : undefined;
	}

	let custom = [];
	if (Array.isArray(field.validate)) {
		custom = field.validate;
	} else if (field.validate) {
		custom = [field.validate];
	}

	for (const validator of [...type.validators, ...custom]) {
		const message = validator(value, field, values);
		if (message) {
			return message;
		}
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
			const type = fieldTypeFor(field);
			const disabled = sectionDisabled || resolveRule(field.disabled, values);
			const hidden = sectionHidden || resolveRule(field.hidden, values);
			const required = resolveRule(field.required, values);
			const active = !disabled && !hidden;
			const value = values[field.name] === undefined ? type.emptyValue : values[field.name];
			return {
				field,
				type,
				value,
				disabled,
				hidden,
				required,
				active,
				error: active ? errorFor(field, type, value, required, values) : undefined,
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
 * FieldConfig: `name`, `type` ('text'|'email'|'number'|'password'|'textarea'|'select'|'segmented'|'switch' = 'text';
 * any other value throws), `label`, `hint`, `placeholder`, `width` ('half'|'full' = 'full'), `required`, `optional`,
 * `disabled`, `hidden`, `min`, `max`, `options`, `messages`, `validate`.
 * Number fields hold a number, or `undefined` when empty; give their `initialValues` as numbers.
 * `required`, `disabled` and `hidden` take `boolean | (values) => boolean`. `min`/`max` bound a number field's
 * value and a text field's length.
 *
 * Validation: an empty field only fails `required`. Otherwise the type's validators run (email format, min/max),
 * then `validate`, which is one validator or an array of them. A validator is
 * `(value, field, values) => string | undefined`; the first message wins and nothing after it runs.
 * The built-ins are exported as `validators` for reuse. `messages` overrides the default text by key:
 * `required`, `email`, `min`, `max`.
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
function ConfigFormRender(
	{ fields, sections, initialValues = {}, onSubmit, submitLabel = 'Submit', className = '', id },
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
		const { field, type, value, disabled, required } = state;
		const label = (
			<>
				{field.label}
				{field.optional && !required ? <span className="tu-config-form__optional">Optional</span> : null}
			</>
		);

		return type.render({
			setRef: (node) => {
				controlRefs.current[field.name] = node;
			},
			controlId: `${formId}-${field.name}`,
			field,
			label,
			error: attempted ? state.error : undefined,
			required,
			disabled,
			value,
			setValue: (next) => setValue(field.name, next),
		});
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

	const classes = `tu-base tu-config-form ${className}`.trim();

	return (
		<form ref={ref} noValidate className={classes} onSubmit={handleSubmit} id={id}>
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
						{group.group.description ? (
							<p id={descriptionId} className="tu-config-form__description">{group.group.description}</p>
						) : null}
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
}

export const ConfigForm = forwardRef(ConfigFormRender);
