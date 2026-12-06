import { forwardRef, useId } from 'react';
import { ChevronDownIcon } from '../../icons';
import '../Input/Input.css';
import './Select.css';

/**
 * Native select styled as an Input field, with a chevron in the field.
 * Renders a `<div>` wrapper with a `<label for>`, so the hint and error are read once, via `aria-describedby`.
 * `className` goes on the wrapper; `ref` and the control props go on the `<select>`,
 * so `value` + `onChange` (controlled) and `defaultValue` (uncontrolled) work as on a native select.
 *
 * @param {object} props
 * @param {import('react').ReactNode} [props.label] Visible label text.
 * @param {import('react').ReactNode} [props.hint] Help text under the control; hidden while `error` is set.
 * @param {import('react').ReactNode} [props.error] Error message; sets `aria-invalid` and a danger border.
 * @param {boolean} [props.required=false] Marks the field required and shows a danger asterisk.
 * @param {(string | {value: string, label: string})[]} [props.options=[]] Options; a string is both value and label.
 * @param {string} [props.value] Selected value (controlled).
 * @param {string} [props.defaultValue] Initial value (uncontrolled).
 * @param {(event: import('react').ChangeEvent<HTMLSelectElement>) => void} [props.onChange]
 * @param {(event: import('react').FocusEvent<HTMLSelectElement>) => void} [props.onBlur]
 * @param {string} [props.name]
 * @param {boolean} [props.disabled]
 * @param {string} [props.id] Id for the `<select>`; generated when omitted.
 * @param {string} [props['aria-label']] Accessible name when there is no visible `label`.
 * @param {string} [props['aria-describedby']] Joined after the hint or error id.
 * @param {string} [props.className='']
 */
function SelectRender(
	{
		label,
		hint,
		error,
		required = false,
		options = [],
		value,
		defaultValue,
		onChange,
		onBlur,
		name,
		disabled,
		id,
		'aria-label': ariaLabel,
		'aria-describedby': callerDescribedBy,
		className = '',
	},
	ref
) {
	const generatedId = useId();
	const controlId = id || generatedId;
	const hintId = `${controlId}-hint`;
	const errorId = `${controlId}-error`;

	let ownDescribedBy = '';
	if (error) {
		ownDescribedBy = errorId;
	} else if (hint) {
		ownDescribedBy = hintId;
	}
	const describedBy = `${ownDescribedBy} ${callerDescribedBy || ''}`.trim() || undefined;

	const classes = `tu-field tu-select ${className}`.trim();

	return (
		<div className={classes}>
			{label ? (
				<label htmlFor={controlId} className="tu-field__label">
					{label}
					{required ? <span className="tu-field__required" aria-hidden="true">*</span> : null}
				</label>
			) : null}
			<span className="tu-select__box">
				<select
					ref={ref}
					id={controlId}
					name={name}
					value={value}
					defaultValue={defaultValue}
					onChange={onChange}
					onBlur={onBlur}
					disabled={disabled}
					className="tu-field__control tu-select__control"
					required={required}
					aria-label={ariaLabel}
					aria-invalid={error ? true : undefined}
					aria-describedby={describedBy}
				>
					{options.map((option) => {
						const optionValue = typeof option === 'string' ? option : option.value;
						const text = typeof option === 'string' ? option : option.label;
						return <option key={optionValue} value={optionValue}>{text}</option>;
					})}
				</select>
				<ChevronDownIcon className="tu-select__chevron" />
			</span>
			{error ? <p id={errorId} className="tu-field__error">{error}</p> : null}
			{!error && hint ? <p id={hintId} className="tu-field__hint">{hint}</p> : null}
		</div>
	);
}

export const Select = forwardRef(SelectRender);
