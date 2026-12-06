import { forwardRef, useId, useState } from 'react';
import '../Input/Input.css';
import './Switch.css';

/**
 * On/off switch: a `<button role="switch">` holding the 40×24 track and an optional visible label.
 * Space and Enter toggle it (native button behaviour). Without `label`, pass an `aria-label`.
 * Pass `checked` + `onChange` to control it, or `defaultChecked` to let it manage its own state.
 * With `hint` or `error` the switch sits in Input's `.tu-field` wrapper with the text below it;
 * without them it renders only the button.
 * `className` goes on the outermost element (the wrapper when there is one); `ref`, `id` and the aria props
 * go on the button, and a passed `aria-describedby` is kept.
 *
 * @param {object} props
 * @param {boolean} [props.checked] On state (controlled).
 * @param {boolean} [props.defaultChecked=false] Initial on state (uncontrolled).
 * @param {(checked: boolean) => void} [props.onChange] Called with the new state on toggle.
 * @param {import('react').ReactNode} [props.label] Visible label, also the accessible name.
 * @param {import('react').ReactNode} [props.hint] Help text under the switch; hidden while `error` is set.
 * @param {import('react').ReactNode} [props.error] Error message; sets `aria-invalid` and a danger border on the track.
 * @param {boolean} [props.required=false] Shows a danger asterisk after the label and sets `aria-required`.
 * @param {boolean} [props.disabled=false]
 * @param {(event: import('react').MouseEvent<HTMLButtonElement>) => void} [props.onClick] Runs before `onChange`.
 * @param {string} [props.id]
 * @param {string} [props['aria-label']] Accessible name when there is no visible `label`.
 * @param {string} [props['aria-describedby']] Joined after the hint or error id.
 * @param {string} [props.className='']
 */
function SwitchRender(
	{
		checked,
		defaultChecked = false,
		onChange,
		label,
		hint,
		error,
		required = false,
		disabled = false,
		onClick,
		id,
		'aria-label': ariaLabel,
		'aria-describedby': ariaDescribedBy,
		className = '',
	},
	ref
) {
	const baseId = useId();
	const hintId = `${baseId}-hint`;
	const errorId = `${baseId}-error`;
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

	let describedBy = ariaDescribedBy;
	if (error) {
		describedBy = `${errorId} ${ariaDescribedBy || ''}`.trim();
	} else if (hint) {
		describedBy = `${hintId} ${ariaDescribedBy || ''}`.trim();
	}

	const hasField = Boolean(hint || error);
	const controlClasses = `tu-switch ${className}`.trim();
	const fieldClasses = `tu-field tu-switch-field ${className}`.trim();

	const control = (
		<button
			ref={ref}
			id={id}
			type="button"
			role="switch"
			aria-checked={isOn}
			aria-label={ariaLabel}
			aria-describedby={describedBy}
			aria-required={required || undefined}
			aria-invalid={error ? true : undefined}
			disabled={disabled}
			className={hasField ? 'tu-switch' : controlClasses}
			onClick={handleClick}
		>
			<span className="tu-switch__track" aria-hidden="true">
				<span className="tu-switch__knob" />
			</span>
			{label ? (
				<span className="tu-switch__label">
					{label}
					{required ? <span className="tu-field__required" aria-hidden="true">*</span> : null}
				</span>
			) : null}
		</button>
	);

	if (!hasField) {
		return control;
	}

	return (
		<div className={fieldClasses}>
			{control}
			{error ? <p id={errorId} className="tu-field__error">{error}</p> : null}
			{!error && hint ? <p id={hintId} className="tu-field__hint">{hint}</p> : null}
		</div>
	);
}

export const Switch = forwardRef(SwitchRender);
