import { forwardRef } from 'react';
import './Card.css';

/**
 * Surface for grouping content. Build it from the parts below.
 *
 * @param {object} props
 * @param {'default'|'flat'|'accent'|'ink'} [props.variant='default'] `accent` fills with `--cat`; `ink` is espresso, max one per view.
 * @param {boolean} [props.interactive=false] Lifts on hover and settles on press. Use with `as="a"` or `as="button"`.
 *   Add `className="tu-press--lg"` for the larger feature-card shadow.
 * @param {'div'|'a'|'article'|'button'} [props.as='div'] Element to render.
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
export const Card = forwardRef(function Card(
	{ variant = 'default', interactive = false, as: Tag = 'div', className = '', children, ...rest },
	ref,
) {
	const buttonProps = Tag === 'button' ? { type: 'button' } : {};

	return (
		<Tag
			ref={ref}
			className={`tu-card ${className}`.trim()}
			data-variant={variant}
			data-interactive={interactive || undefined}
			{...buttonProps}
			{...rest}
		>
			{children}
		</Tag>
	);
});

/**
 * Top block holding the title and description.
 *
 * @param {object} props
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
export const CardHeader = forwardRef(function CardHeader({ className = '', children, ...rest }, ref) {
	return (
		<div ref={ref} className={`tu-card__header ${className}`.trim()} {...rest}>
			{children}
		</div>
	);
});

/**
 * Card heading, 21/650.
 *
 * @param {object} props
 * @param {'h2'|'h3'|'h4'|'p'} [props.as='h3'] Heading level that fits the page outline.
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
export const CardTitle = forwardRef(function CardTitle({ as: Tag = 'h3', className = '', children, ...rest }, ref) {
	return (
		<Tag ref={ref} className={`tu-card__title ${className}`.trim()} {...rest}>
			{children}
		</Tag>
	);
});

/**
 * Secondary text under the title, 14 ink-3.
 *
 * @param {object} props
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
export const CardDescription = forwardRef(function CardDescription({ className = '', children, ...rest }, ref) {
	return (
		<p ref={ref} className={`tu-card__description ${className}`.trim()} {...rest}>
			{children}
		</p>
	);
});

/**
 * Main body of the card.
 *
 * @param {object} props
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
export const CardContent = forwardRef(function CardContent({ className = '', children, ...rest }, ref) {
	return (
		<div ref={ref} className={`tu-card__content ${className}`.trim()} {...rest}>
			{children}
		</div>
	);
});

/**
 * Bottom row with a soft top line, for actions or meta.
 *
 * @param {object} props
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
export const CardFooter = forwardRef(function CardFooter({ className = '', children, ...rest }, ref) {
	return (
		<div ref={ref} className={`tu-card__footer ${className}`.trim()} {...rest}>
			{children}
		</div>
	);
});

/**
 * Thin strip with a label at each end, separated by a bottom border. Pass two children.
 *
 * @param {object} props
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
export const CardMeta = forwardRef(function CardMeta({ className = '', children, ...rest }, ref) {
	return (
		<div ref={ref} className={`tu-card__meta ${className}`.trim()} {...rest}>
			{children}
		</div>
	);
});

/**
 * Preview area for feature cards: stripes over the `--cat` tint, min height 150.
 *
 * @param {object} props
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
export const CardPreview = forwardRef(function CardPreview({ className = '', children, ...rest }, ref) {
	return (
		<div ref={ref} className={`tu-card__preview tu-stripes ${className}`.trim()} {...rest}>
			{children}
		</div>
	);
});
