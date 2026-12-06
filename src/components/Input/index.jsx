import { forwardRef, useId } from 'react';
import './Input.css';

// The wrapper is a div with a separate <label htmlFor> rather than one wrapping <label>,
// so the hint and error text stay out of the control's accessible name and are read once,
// through aria-describedby.
function Field({ id, label, hint, error, required, className, children }) {
	const classes = `tu-field ${className}`.trim();

	return (
		<div className={classes}>
			{label ? (
				<label className="tu-field__label" htmlFor={id}>
					{label}
					{required ? <span className="tu-field__required" aria-hidden="true">*</span> : null}
				</label>
			) : null}
			{children}
			{error ? (
				<p className="tu-field__error" id={`${id}-error`}>{error}</p>
			) : hint ? (
				<p className="tu-field__hint" id={`${id}-hint`}>{hint}</p>
			) : null}
		</div>
	);
}

function describedByFor(id, hint, error, describedBy) {
	const own = error ? `${id}-error` : hint ? `${id}-hint` : '';
	const combined = `${own} ${describedBy || ''}`.trim();
	return combined || undefined;
}

/**
 * Single-line text field with label, hint and error.
 * Controlled (`value` + `onChange`) or uncontrolled (`defaultValue`).
 * `className` goes on the `.tu-field` wrapper; `ref` and the control props go on the `<input>`.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.label] Visible label text.
 * @param {React.ReactNode} [props.hint] Helper text under the control; hidden while `error` is set.
 * @param {React.ReactNode} [props.error] Error message; sets `aria-invalid` and replaces the hint.
 * @param {boolean} [props.required=false] Marks the field required and shows a danger asterisk.
 * @param {string} [props.id] Control id; generated with `useId()` when omitted.
 * @param {string} [props.type='text']
 * @param {string} [props.name]
 * @param {string|number} [props.value] Controlled value.
 * @param {string|number} [props.defaultValue] Uncontrolled initial value.
 * @param {(event: React.ChangeEvent<HTMLInputElement>) => void} [props.onChange]
 * @param {(event: React.FocusEvent<HTMLInputElement>) => void} [props.onBlur]
 * @param {string} [props.placeholder]
 * @param {boolean} [props.disabled]
 * @param {boolean} [props.readOnly]
 * @param {number} [props.min] For `type="number"`.
 * @param {number} [props.max] For `type="number"`.
 * @param {string} [props.autoComplete]
 * @param {string} [props['aria-describedby']] Joined after the hint or error id.
 * @param {string} [props.className=''] Extra class for the wrapper.
 */
function InputRender(
	{
		label,
		hint,
		error,
		required = false,
		id,
		type = 'text',
		name,
		value,
		defaultValue,
		onChange,
		onBlur,
		placeholder,
		disabled,
		readOnly,
		min,
		max,
		autoComplete,
		'aria-describedby': describedBy,
		className = '',
	},
	ref,
) {
	const generatedId = useId();
	const controlId = id || generatedId;

	return (
		<Field id={controlId} label={label} hint={hint} error={error} required={required} className={className}>
			<input
				ref={ref}
				id={controlId}
				type={type}
				name={name}
				value={value}
				defaultValue={defaultValue}
				onChange={onChange}
				onBlur={onBlur}
				placeholder={placeholder}
				disabled={disabled}
				readOnly={readOnly}
				min={min}
				max={max}
				autoComplete={autoComplete}
				className="tu-field__control"
				required={required}
				aria-invalid={error ? true : undefined}
				aria-describedby={describedByFor(controlId, hint, error, describedBy)}
			/>
		</Field>
	);
}

export const Input = forwardRef(InputRender);

/**
 * Multi-line text field with the same wrapper and styles as `Input`. Resizes vertically.
 * Controlled (`value` + `onChange`) or uncontrolled (`defaultValue`).
 * `className` goes on the `.tu-field` wrapper; `ref` and the control props go on the `<textarea>`.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.label] Visible label text.
 * @param {React.ReactNode} [props.hint] Helper text under the control; hidden while `error` is set.
 * @param {React.ReactNode} [props.error] Error message; sets `aria-invalid` and replaces the hint.
 * @param {boolean} [props.required=false] Marks the field required and shows a danger asterisk.
 * @param {string} [props.id] Control id; generated with `useId()` when omitted.
 * @param {number} [props.rows=3]
 * @param {string} [props.name]
 * @param {string} [props.value] Controlled value.
 * @param {string} [props.defaultValue] Uncontrolled initial value.
 * @param {(event: React.ChangeEvent<HTMLTextAreaElement>) => void} [props.onChange]
 * @param {(event: React.FocusEvent<HTMLTextAreaElement>) => void} [props.onBlur]
 * @param {string} [props.placeholder]
 * @param {boolean} [props.disabled]
 * @param {boolean} [props.readOnly]
 * @param {string} [props.autoComplete]
 * @param {string} [props['aria-describedby']] Joined after the hint or error id.
 * @param {string} [props.className=''] Extra class for the wrapper.
 */
function TextareaRender(
	{
		label,
		hint,
		error,
		required = false,
		id,
		rows = 3,
		name,
		value,
		defaultValue,
		onChange,
		onBlur,
		placeholder,
		disabled,
		readOnly,
		autoComplete,
		'aria-describedby': describedBy,
		className = '',
	},
	ref,
) {
	const generatedId = useId();
	const controlId = id || generatedId;

	return (
		<Field id={controlId} label={label} hint={hint} error={error} required={required} className={className}>
			<textarea
				ref={ref}
				id={controlId}
				rows={rows}
				name={name}
				value={value}
				defaultValue={defaultValue}
				onChange={onChange}
				onBlur={onBlur}
				placeholder={placeholder}
				disabled={disabled}
				readOnly={readOnly}
				autoComplete={autoComplete}
				className="tu-field__control"
				required={required}
				aria-invalid={error ? true : undefined}
				aria-describedby={describedByFor(controlId, hint, error, describedBy)}
			/>
		</Field>
	);
}

export const Textarea = forwardRef(TextareaRender);
