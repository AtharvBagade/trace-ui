import { forwardRef, useRef, useState } from 'react';
import './Segmented.css';

function normalizeOption(option) {
	if (typeof option === 'string') {
		return { value: option, label: option, disabled: false };
	}
	return { value: option.value, label: option.label ?? option.value, disabled: Boolean(option.disabled) };
}

/**
 * Single-choice control built on the WAI-ARIA radio group pattern.
 *
 * Props:
 * - `options: (string | {value, label, disabled?})[]` the choices, in order.
 * - `value: string` selected value when controlled.
 * - `defaultValue: string` initial value when uncontrolled.
 * - `onChange(value)` called when the user picks a different option.
 * - `label: string` accessible name for the group (`aria-label`).
 * - `disabled: boolean = false` disables every option.
 * - `className: string = ''` merged onto the root.
 * - `ref` and any other props go to the root `div[role="radiogroup"]`.
 */
export const Segmented = forwardRef(function Segmented(
	{ options = [], value, defaultValue, onChange, label, disabled = false, className = '', ...rest },
	ref
) {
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

	return (
		<div
			ref={ref}
			role="radiogroup"
			aria-label={label}
			aria-disabled={disabled || undefined}
			className={`tu-segmented ${className}`.trim()}
			{...rest}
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
});
