import { forwardRef } from 'react';
import './Kbd.css';

/**
 * Keycaps for a keyboard shortcut, one `<kbd>` per key.
 *
 * @param {object} props
 * @param {string[]} [props.keys=[]] Keys in press order, e.g. `['⌘', 'K']`.
 * @param {string} [props.className=''] Extra class merged after `tu-kbd-group`.
 */
function KbdRender({ keys = [], className = '', ...rest }, ref) {
	const classes = `tu-kbd-group ${className}`.trim();

	return (
		<span ref={ref} className={classes} {...rest}>
			{keys.map((key, index) => (
				<kbd key={`${index}-${key}`} className="tu-kbd">{key}</kbd>
			))}
		</span>
	);
}

export const Kbd = forwardRef(KbdRender);
