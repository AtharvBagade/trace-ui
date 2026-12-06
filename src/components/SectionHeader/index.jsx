import { forwardRef } from 'react';
import './SectionHeader.css';

const SECTION_HEADER_TAGS = ['h2', 'h3'];

/**
 * Section title with an optional action on the right, e.g. a "View all" ghost button.
 *
 * @param {object} props
 * @param {React.ReactNode} props.title Heading text.
 * @param {React.ReactNode} [props.action] Content aligned to the right of the title.
 * @param {'h2'|'h3'} [props.as='h2'] Heading level.
 * @param {string} [props.className='']
 */
function SectionHeaderRender(
	{ title, action, as = 'h2', className = '', id },
	ref,
) {
	let Heading = as;
	if (!SECTION_HEADER_TAGS.includes(as)) {
		const given = typeof as === 'string' ? `"${as}"` : `component ${as?.displayName || as?.name || as?.render?.name || '(anonymous)'}`;
		console.warn(`SectionHeader: ${given} is not an allowed tag (${SECTION_HEADER_TAGS.join(', ')}); rendering <h2> instead.`);
		Heading = 'h2';
	}

	const classes = `tu-base tu-section-header ${className}`.trim();

	return (
		<div ref={ref} className={classes} id={id}>
			<Heading className="tu-section-header__title">{title}</Heading>
			{action != null ? <div className="tu-section-header__action">{action}</div> : null}
		</div>
	);
}

export const SectionHeader = forwardRef(SectionHeaderRender);
