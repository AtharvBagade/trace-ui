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
 * @param {string} [props.id]
 * @param {string} [props['aria-label']]
 * @param {string} [props.className='']
 * @param {React.ReactNode} props.children
 */
function ChipRender(
	{
		selected = false,
		tone = 'default',
		onClick,
		disabled,
		type = 'button',
		id,
		'aria-label': ariaLabel,
		className = '',
		children,
	},
	ref,
) {
	const classes = `tu-chip tu-press ${className}`.trim();

	return (
		<button
			ref={ref}
			id={id}
			type={type}
			disabled={disabled}
			onClick={onClick}
			aria-label={ariaLabel}
			className={classes}
			aria-pressed={selected}
			data-tone={tone}
		>
			{children}
		</button>
	);
}

export const Chip = forwardRef(ChipRender);
