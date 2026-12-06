import { forwardRef } from 'react';
import './SectionHeader.css';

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
	{ title, action, as = 'h2', className = '', ...rest },
	ref,
) {
	const Heading = as;

	const classes = `tu-section-header ${className}`.trim();

	return (
		<div ref={ref} className={classes} {...rest}>
			<Heading className="tu-section-header__title">{title}</Heading>
			{action != null ? <div className="tu-section-header__action">{action}</div> : null}
		</div>
	);
}

export const SectionHeader = forwardRef(SectionHeaderRender);
