import { forwardRef, useId, useRef, useState } from 'react';
import '../Input/Input.css';
import './Segmented.css';

function normalizeOption(option) {
	if (typeof option === 'string') {
		return { value: option, label: option, disabled: false };
	}
	return { value: option.value, label: option.label ?? option.value, disabled: Boolean(option.disabled) };
}

/**
 * Single-choice control built on the WAI-ARIA radio group pattern.
 * With `label`, `hint` or `error` the group sits in Input's `.tu-field` wrapper, with the label above it
 * and the hint or error below; without them it renders only the group. Without `label`, pass an `aria-label`.
 * `ref` goes to the `div[role="radiogroup"]`; `className` to the outermost element (the wrapper when there is one).
 * Also takes `aria-label` (names the group when there is no visible `label`) and `aria-describedby`
 * (joined after the hint or error id).
 *
 * @param {object} props
 * @param {(string | {value: string, label?: React.ReactNode, disabled?: boolean})[]} [props.options=[]] The choices, in order.
 * @param {string} [props.value] Selected value when controlled.
 * @param {string} [props.defaultValue] Initial value when uncontrolled.
 * @param {(value: string) => void} [props.onChange] Called when the user picks a different option.
 * @param {React.ReactNode} [props.label] Visible label above the group; names it via `aria-labelledby`.
 * @param {React.ReactNode} [props.hint] Help text under the group; hidden while `error` is set.
 * @param {React.ReactNode} [props.error] Error message; sets `aria-invalid` and a danger border on the track.
 * @param {boolean} [props.required=false] Shows a danger asterisk after the label and sets `aria-required`.
 * @param {boolean} [props.disabled=false] Disables every option.
 * @param {string} [props.id] Id for the radiogroup.
 * @param {string} [props.className='']
 */
function SegmentedRender(
	{
		options = [],
		value,
		defaultValue,
		onChange,
		label,
		hint,
		error,
		required = false,
		disabled = false,
		id,
		'aria-label': ariaLabel,
		'aria-describedby': ariaDescribedBy,
		className = '',
	},
	ref
) {
	const baseId = useId();
	const labelId = `${baseId}-label`;
	const hintId = `${baseId}-hint`;
	const errorId = `${baseId}-error`;
	const [internalValue, setInternalValue] = useState(defaultValue);
	const isControlled = value !== undefined;
	const selectedValue = isControlled ? value : internalValue;
	const optionRefs = useRef([]);

	const items = options.map(normalizeOption);
	const isEnabled = (item) => !disabled && !item.disabled;

	const selectedIndex = items.findIndex((item) => item.value === selectedValue);
	// With nothing selected (or the selection disabled), the first enabled option takes the tab stop.
	const tabStopIndex = selectedIndex !== -1 && isEnabled(items[selectedIndex])
		? selectedIndex
		: items.findIndex(isEnabled);

	const select = (index) => {
		const item = items[index];
		optionRefs.current[index].focus();
		if (item.value === selectedValue) {
			return;
		}
		if (!isControlled) {
			setInternalValue(item.value);
		}
		if (onChange) {
			onChange(item.value);
		}
	};

	const findEnabled = (start, step) => {
		let index = start;
		for (let checked = 0; checked < items.length; checked++) {
			if (index < 0) {
				index = items.length - 1;
			} else if (index >= items.length) {
				index = 0;
			}
			if (isEnabled(items[index])) {
				return index;
			}
			index += step;
		}
		return -1;
	};

	const handleKeyDown = (event, index) => {
		let target = -1;
		if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
			target = findEnabled(index + 1, 1);
		} else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
			target = findEnabled(index - 1, -1);
		} else if (event.key === 'Home') {
			target = findEnabled(0, 1);
		} else if (event.key === 'End') {
			target = findEnabled(items.length - 1, -1);
		} else {
			return;
		}
		event.preventDefault();
		if (target !== -1) {
			select(target);
		}
	};

	let describedBy = ariaDescribedBy;
	if (error) {
		describedBy = `${errorId} ${ariaDescribedBy || ''}`.trim();
	} else if (hint) {
		describedBy = `${hintId} ${ariaDescribedBy || ''}`.trim();
	}

	const hasField = Boolean(label || hint || error);
	const controlClasses = `tu-base tu-segmented ${className}`.trim();
	const fieldClasses = `tu-base tu-field tu-segmented-field ${className}`.trim();

	const group = (
		<div
			ref={ref}
			id={id}
			role="radiogroup"
			aria-label={ariaLabel}
			aria-labelledby={label ? labelId : undefined}
			aria-describedby={describedBy}
			aria-required={required || undefined}
			aria-invalid={error ? true : undefined}
			aria-disabled={disabled || undefined}
			className={hasField ? 'tu-segmented' : controlClasses}
		>
			{items.map((item, index) => (
				<button
					key={item.value}
					ref={(node) => { optionRefs.current[index] = node; }}
					type="button"
					role="radio"
					aria-checked={item.value === selectedValue}
					tabIndex={index === tabStopIndex ? 0 : -1}
					disabled={!isEnabled(item)}
					className="tu-segmented__option"
					onClick={() => select(index)}
					onKeyDown={(event) => handleKeyDown(event, index)}
				>
					{item.label}
				</button>
			))}
		</div>
	);

	if (!hasField) {
		return group;
	}

	// A radiogroup isn't labelable, so the label is a plain element referenced by aria-labelledby, not a <label for>.
	return (
		<div className={fieldClasses}>
			{label ? (
				<span id={labelId} className="tu-field__label">
					{label}
					{required ? <span className="tu-field__required" aria-hidden="true">*</span> : null}
				</span>
			) : null}
			{group}
			{error ? <p id={errorId} className="tu-field__error">{error}</p> : null}
			{!error && hint ? <p id={hintId} className="tu-field__hint">{hint}</p> : null}
		</div>
	);
}

export const Segmented = forwardRef(SegmentedRender);
