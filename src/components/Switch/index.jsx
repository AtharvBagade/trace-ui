import { forwardRef, useState } from 'react';
import './Switch.css';

/**
 * On/off switch: a `<button role="switch">` holding the 40×24 track and an optional visible label.
 * Space and Enter toggle it (native button behaviour). Without `label`, pass an `aria-label`.
 * Pass `checked` + `onChange` to control it, or `defaultChecked` to let it manage its own state.
 *
 * @param {object} props
 * @param {boolean} [props.checked] On state (controlled).
 * @param {boolean} [props.defaultChecked=false] Initial on state (uncontrolled).
 * @param {(checked: boolean) => void} [props.onChange] Called with the new state on toggle.
 * @param {import('react').ReactNode} [props.label] Visible label, also the accessible name.
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.className='']
 */
export const Switch = forwardRef(function Switch(
	{ checked, defaultChecked = false, onChange, label, disabled = false, onClick, className = '', ...rest },
	ref
) {
	const [internalChecked, setInternalChecked] = useState(defaultChecked);
	const isControlled = checked !== undefined;
	const isOn = isControlled ? checked : internalChecked;

	const handleClick = (event) => {
		if (onClick) {
			onClick(event);
		}
		const next = !isOn;
		if (!isControlled) {
			setInternalChecked(next);
		}
		if (onChange) {
			onChange(next);
		}
	};

	return (
		<button
			ref={ref}
			type="button"
			role="switch"
			aria-checked={isOn}
			disabled={disabled}
			className={`tu-switch ${className}`.trim()}
			onClick={handleClick}
			{...rest}
		>
			<span className="tu-switch__track" aria-hidden="true">
				<span className="tu-switch__knob" />
			</span>
			{label && <span className="tu-switch__label">{label}</span>}
		</button>
	);
});
