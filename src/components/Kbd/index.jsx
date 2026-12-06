import { forwardRef } from 'react';
import './Kbd.css';

/**
 * Keycaps for a keyboard shortcut, one `<kbd>` per key.
 *
 * @param {object} props
 * @param {string[]} [props.keys=[]] Keys in press order, e.g. `['⌘', 'K']`.
 * @param {string} [props.className=''] Extra class merged after `tu-kbd-group`.
 */
function KbdRender({ keys = [], className = '', id }, ref) {
	const classes = `tu-base tu-kbd-group ${className}`.trim();

	return (
		<span ref={ref} className={classes} id={id}>
			{keys.map((key, index) => (
				<kbd key={`${index}-${key}`} className="tu-kbd">{key}</kbd>
			))}
		</span>
	);
}

export const Kbd = forwardRef(KbdRender);
