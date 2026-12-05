import { forwardRef, useId } from 'react';
import { ChevronDownIcon } from '../../icons';
import './Select.css';

/**
 * Native select styled as an Input field, with a chevron in the field.
 * `className` goes on the field wrapper; `ref` and every other prop go on the `<select>`,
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
 * @param {string} [props.className='']
 */
export const Select = forwardRef(function Select(
	{ label, hint, error, required = false, options = [], className = '', ...rest },
	ref
) {
	const id = useId();
	const hintId = `${id}-hint`;
	const errorId = `${id}-error`;

	let describedBy;
	if (error) {
		describedBy = errorId;
	} else if (hint) {
		describedBy = hintId;
	}

	return (
		<label className={`tu-select ${className}`.trim()}>
			{label && (
				<span className="tu-select__label">
					{label}
					{required && <span className="tu-select__required" aria-hidden="true">*</span>}
				</span>
			)}
			<span className="tu-select__box">
				<select
					ref={ref}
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
		</label>
	);
});
