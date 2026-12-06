import { forwardRef } from 'react';
import './Label.css';

const LABEL_TAGS = ['span', 'p', 'label', 'div'];

/**
 * Sentence-case meta text for breadcrumbs, group headings and card meta.
 *
 * @param {object} props
 * @param {'span'|'p'|'label'|'div'} [props.as='span'] Element to render.
 * @param {string} [props.htmlFor] With `as="label"`, the id of the control it labels.
 * @param {string} [props.id]
 * @param {string} [props.className=''] Extra class merged after `tu-label`.
 * @param {React.ReactNode} [props.children] Label text.
 */
function LabelRender({ as = 'span', htmlFor, id, className = '', children }, ref) {
	let Tag = as;
	if (!LABEL_TAGS.includes(as)) {
		const given = typeof as === 'string' ? `"${as}"` : `component ${as?.displayName || as?.name || as?.render?.name || '(anonymous)'}`;
		console.warn(`Label: ${given} is not an allowed tag (${LABEL_TAGS.join(', ')}); rendering <span> instead.`);
		Tag = 'span';
	}

	const classes = `tu-base tu-label ${className}`.trim();

	return (
		<Tag ref={ref} id={id} htmlFor={Tag === 'label' ? htmlFor : undefined} className={classes}>
			{children}
		</Tag>
	);
}

export const Label = forwardRef(LabelRender);
