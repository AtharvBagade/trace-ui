import { forwardRef } from 'react';
import './Label.css';

/**
 * Sentence-case meta text for breadcrumbs, group headings and card meta.
 *
 * @param {object} props
 * @param {'span'|'p'|'label'|'div'} [props.as='span'] Element to render.
 * @param {string} [props.className=''] Extra class merged after `tu-label`.
 * @param {React.ReactNode} [props.children] Label text.
 */
export const Label = forwardRef(function Label({ as: Component = 'span', className = '', children, ...rest }, ref) {
	return (
		<Component ref={ref} className={`tu-label ${className}`.trim()} {...rest}>
			{children}
		</Component>
	);
});
