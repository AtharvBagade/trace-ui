import { forwardRef } from 'react';
import './Chip.css';

/**
 * Toggleable filter chip rendered as a `<button aria-pressed>`.
 *
 * @param {object} props
 * @param {boolean} [props.selected=false] Pressed state; selected chips are espresso.
 * @param {'default'|'danger'} [props.tone='default'] `danger` uses the danger colour for border and text.
 * @param {(event: React.MouseEvent<HTMLButtonElement>) => void} [props.onClick]
 * @param {boolean} [props.disabled]
 * @param {string} [props.type='button']
 * @param {string} [props.className='']
 * @param {React.ReactNode} props.children
 */
function ChipRender(
	{ selected = false, tone = 'default', type = 'button', className = '', children, ...rest },
	ref,
) {
	const classes = `tu-chip tu-press ${className}`.trim();

	return (
		<button
			ref={ref}
			type={type}
			className={classes}
			aria-pressed={selected}
			data-tone={tone}
			{...rest}
		>
			{children}
		</button>
	);
}

export const Chip = forwardRef(ChipRender);
