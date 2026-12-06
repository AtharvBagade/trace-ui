import { forwardRef, useId } from 'react';
import './Hero.css';

/**
 * Page header panel: a card tinted with the scope's `--cat`, with an eyebrow,
 * a display title, a lead and a row of badges. Set `--cat` on the hero or a
 * parent to change the tint.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.index] Short index shown in the mono chip, e.g. "02".
 * @param {React.ReactNode} [props.eyebrow] Label text next to the index chip.
 * @param {React.ReactNode} props.title Display heading, rendered as the page `<h1>`.
 * @param {React.ReactNode} [props.lead] Lead paragraph under the title.
 * @param {React.ReactNode} [props.icon] Outline icon drawn oversized in the corner; decorative.
 * @param {React.ReactNode} [props.children] Badges shown under the lead.
 * @param {string} [props.id]
 * @param {string} [props['data-cat']] Pastel name that sets `--cat` for the tint, e.g. "coral".
 * @param {string} [props.className='']
 */
function HeroRender(
	{ index, eyebrow, title, lead, icon, children, id, 'data-cat': dataCat, className = '' },
	ref,
) {
	const titleId = useId();
	const hasEyebrow = index != null || eyebrow != null;

	const classes = `tu-hero ${className}`.trim();

	return (
		<section
			ref={ref}
			id={id}
			className={classes}
			aria-labelledby={title != null ? titleId : undefined}
			data-cat={dataCat}
		>
			{icon != null ? (
				<div className="tu-hero__icon" aria-hidden="true">
					{icon}
				</div>
			) : null}
			{hasEyebrow ? (
				<div className="tu-hero__eyebrow">
					{index != null ? <span className="tu-hero__index">{index}</span> : null}
					{eyebrow != null ? <span className="tu-hero__label">{eyebrow}</span> : null}
				</div>
			) : null}
			{title != null ? (
				<h1 id={titleId} className="tu-hero__title">
					{title}
				</h1>
			) : null}
			{lead != null ? <p className="tu-hero__lead">{lead}</p> : null}
			{children != null ? <div className="tu-hero__badges">{children}</div> : null}
		</section>
	);
}

export const Hero = forwardRef(HeroRender);
