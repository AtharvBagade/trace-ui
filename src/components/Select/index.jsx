import { forwardRef, useId } from 'react';
import { ChevronDownIcon } from '../../icons';
import '../Input/Input.css';
import './Select.css';

/**
 * Native select styled as an Input field, with a chevron in the field.
 * Renders a `<div>` wrapper with a `<label for>`, so the hint and error are read once, via `aria-describedby`.
 * `className` goes on the wrapper; `ref` and every other prop go on the `<select>`,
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
 * @param {boolean} [props.disabled]
 * @param {string} [props.id] Id for the `<select>`; generated when omitted.
 * @param {string} [props.className='']
 */
function SelectRender(
	{ label, hint, error, required = false, options = [], id, className = '', 'aria-describedby': callerDescribedBy, ...rest },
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
					className="tu-field__control tu-select__control"
					required={required}
					aria-invalid={error ? true : undefined}
					aria-describedby={describedBy}
					{...rest}
				>
					{options.map((option) => {
						const value = typeof option === 'string' ? option : option.value;
						const text = typeof option === 'string' ? option : option.label;
						return <option key={value} value={value}>{text}</option>;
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
