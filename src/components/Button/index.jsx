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
 * @param {React.ReactNode} [props.leadingIcon] Icon shown before the label; decorative.
 * @param {React.ReactNode} [props.trailingIcon] Icon shown after the label; decorative.
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
export const Button = forwardRef(function Button(
	{
		variant = 'secondary',
		size = 'md',
		type = 'button',
		disabled,
		leadingIcon,
		trailingIcon,
		className = '',
		children,
		...rest
	},
	ref,
) {
	return (
		<button
			ref={ref}
			type={type}
			disabled={disabled}
			className={`tu-button ${className}`.trim()}
			data-variant={variant}
			data-size={size}
			data-interactive={variant !== 'ghost' || undefined}
			{...rest}
		>
			{leadingIcon && <span className="tu-button__icon" aria-hidden="true">{leadingIcon}</span>}
			{children}
			{trailingIcon && <span className="tu-button__icon" aria-hidden="true">{trailingIcon}</span>}
		</button>
	);
});
