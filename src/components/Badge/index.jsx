import { forwardRef } from 'react';
import './Badge.css';

/**
 * Small, non-interactive label for counts, states and categories.
 *
 * @param {object} props
 * @param {'neutral'|'status'|'pastel'} [props.tone='neutral'] Espresso fill, status dot, or pastel fill.
 * @param {'success'|'warning'|'danger'} [props.status='success'] Dot colour when `tone="status"`.
 * @param {string} [props.color='mint'] Pastel token name used when `tone="pastel"`.
 * @param {string} [props.className='']
 * @param {object} [props.style]
 * @param {React.ReactNode} props.children
 */
function BadgeRender(
	{ tone = 'neutral', status = 'success', color = 'mint', className = '', style, children, id },
	ref,
) {
	const badgeStyle = tone === 'pastel' ? { '--badge-color': `var(--${color})`, ...style } : style;

	const classes = `tu-base tu-badge ${className}`.trim();

	return (
		<span
			ref={ref}
			className={classes}
			data-tone={tone}
			data-status={tone === 'status' ? status : undefined}
			style={badgeStyle}
			id={id}
		>
			{tone === 'status' ? <span className="tu-badge__dot" aria-hidden="true" /> : null}
			{children}
		</span>
	);
}

export const Badge = forwardRef(BadgeRender);
