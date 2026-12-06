import { forwardRef } from 'react';
import './IconTile.css';

/**
 * Square pastel tile that carries category identity.
 * Decorative by default; pass `label` to expose it as an image.
 *
 * @param {object} props
 * @param {import('react').ReactNode} props.icon Icon element, usually from `src/icons`.
 * @param {string} [props.color='cat'] Pastel or brown token name (`'mint'`, `'caramel'`, ...), or `'cat'` for the scope's category colour.
 * @param {20|32} [props.size=32] Tile size in px.
 * @param {string} [props.label] Accessible name; adds `role="img"` and `aria-label`.
 * @param {string} [props.className='']
 * @param {object} [props.style]
 */
function IconTileRender(
	{ icon, color = 'cat', size = 32, label, className = '', style, id },
	ref
) {
	const classes = `tu-base tu-icon-tile ${className}`.trim();

	return (
		<span
			ref={ref}
			className={classes}
			data-size={size}
			role={label ? 'img' : undefined}
			aria-label={label || undefined}
			aria-hidden={label ? undefined : true}
			style={{ '--tile-color': `var(--${color})`, ...style }}
			id={id}
		>
			{icon}
		</span>
	);
}

export const IconTile = forwardRef(IconTileRender);
