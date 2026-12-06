import { forwardRef } from 'react';
import './Button.css';

/**
 * Button with a lift on hover and a settle on press. Ghost buttons use a hover wash instead.
 *
 * @param {object} props
 * @param {'primary'|'secondary'|'ghost'|'cat'} [props.variant='secondary']
 * @param {'sm'|'md'|'lg'} [props.size='md']
 * @param {'button'|'submit'|'reset'} [props.type='button']
 * @param {boolean} [props.disabled]
 * @param {(event: React.MouseEvent<HTMLButtonElement>) => void} [props.onClick]
 * @param {React.ReactNode} [props.leadingIcon] Icon shown before the label; decorative.
 * @param {React.ReactNode} [props.trailingIcon] Icon shown after the label; decorative.
 * @param {string} [props.id]
 * @param {string} [props['aria-label']] Accessible name for icon-only buttons.
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
function ButtonRender(
	{
		variant = 'secondary',
		size = 'md',
		type = 'button',
		disabled,
		onClick,
		leadingIcon,
		trailingIcon,
		id,
		'aria-label': ariaLabel,
		className = '',
		children,
	},
	ref,
) {
	const classes = `tu-button tu-press ${className}`.trim();

	return (
		<button
			ref={ref}
			id={id}
			type={type}
			disabled={disabled}
			onClick={onClick}
			aria-label={ariaLabel}
			className={classes}
			data-variant={variant}
			data-size={size}
		>
			{leadingIcon ? <span className="tu-button__icon" aria-hidden="true">{leadingIcon}</span> : null}
			{children}
			{trailingIcon ? <span className="tu-button__icon" aria-hidden="true">{trailingIcon}</span> : null}
		</button>
	);
}

export const Button = forwardRef(ButtonRender);
