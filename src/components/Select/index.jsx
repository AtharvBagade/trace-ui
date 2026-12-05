import { forwardRef, useId } from 'react';
import { ChevronDownIcon } from '../../icons';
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
export const Select = forwardRef(function Select(
	{ label, hint, error, required = false, options = [], id, className = '', ...rest },
	ref
) {
	const generatedId = useId();
	const controlId = id || generatedId;
	const hintId = `${controlId}-hint`;
	const errorId = `${controlId}-error`;

	let describedBy;
	if (error) {
		describedBy = errorId;
	} else if (hint) {
		describedBy = hintId;
	}

	return (
		<div className={`tu-select ${className}`.trim()}>
			{label && (
				<label htmlFor={controlId} className="tu-select__label">
					{label}
					{required && <span className="tu-select__required" aria-hidden="true">*</span>}
				</label>
			)}
			<span className="tu-select__box">
				<select
					ref={ref}
					id={controlId}
					className="tu-select__control"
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
			{error && <span id={errorId} className="tu-select__error">{error}</span>}
			{!error && hint && <span id={hintId} className="tu-select__hint">{hint}</span>}
		</div>
	);
});
