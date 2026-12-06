import { forwardRef } from 'react';
import './Card.css';

const CARD_TAGS = ['div', 'a', 'article', 'button'];
const CARD_TITLE_TAGS = ['h2', 'h3', 'h4', 'p'];

/**
 * Surface for grouping content. Build it from the parts below.
 *
 * Also takes `aria-label`, `aria-hidden` and `data-cat` (pastel name that sets `--cat` for this card, e.g. "mint").
 *
 * @param {object} props
 * @param {'default'|'flat'|'accent'|'ink'} [props.variant='default'] `accent` fills with `--cat`; `ink` is espresso, max one per view.
 * @param {boolean} [props.interactive=false] Lifts on hover and settles on press. Use with `as="a"` or `as="button"`.
 *   Add `className="tu-press--lg"` for the larger feature-card shadow.
 * @param {'div'|'a'|'article'|'button'} [props.as='div'] Element to render.
 * @param {string} [props.href] With `as="a"`.
 * @param {string} [props.target] With `as="a"`.
 * @param {string} [props.rel] With `as="a"`.
 * @param {boolean} [props.disabled] With `as="button"`.
 * @param {(event: React.MouseEvent) => void} [props.onClick]
 * @param {string} [props.id]
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
function CardRender(
	{
		variant = 'default',
		interactive = false,
		as = 'div',
		href,
		target,
		rel,
		disabled,
		onClick,
		id,
		'aria-label': ariaLabel,
		'aria-hidden': ariaHidden,
		'data-cat': dataCat,
		className = '',
		children,
	},
	ref,
) {
	let Tag = as;
	if (!CARD_TAGS.includes(as)) {
		const given = typeof as === 'string' ? `"${as}"` : `component ${as?.displayName || as?.name || as?.render?.name || '(anonymous)'}`;
		console.warn(`Card: ${given} is not an allowed tag (${CARD_TAGS.join(', ')}); rendering <div> instead.`);
		Tag = 'div';
	}

	const isLink = Tag === 'a';
	const isButton = Tag === 'button';

	const classes = `tu-base tu-card ${className}`.trim();

	return (
		<Tag
			ref={ref}
			id={id}
			href={isLink ? href : undefined}
			target={isLink ? target : undefined}
			rel={isLink ? rel : undefined}
			type={isButton ? 'button' : undefined}
			disabled={isButton ? disabled : undefined}
			onClick={onClick}
			aria-label={ariaLabel}
			aria-hidden={ariaHidden}
			className={classes}
			data-variant={variant}
			data-interactive={interactive || undefined}
			data-cat={dataCat}
		>
			{children}
		</Tag>
	);
}

export const Card = forwardRef(CardRender);

/**
 * Top block holding the title and description.
 *
 * @param {object} props
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
function CardHeaderRender({ className = '', children, id }, ref) {
	const classes = `tu-base tu-card__header ${className}`.trim();

	return (
		<div ref={ref} className={classes} id={id}>
			{children}
		</div>
	);
}

export const CardHeader = forwardRef(CardHeaderRender);

/**
 * Card heading, 21/650.
 *
 * @param {object} props
 * @param {'h2'|'h3'|'h4'|'p'} [props.as='h3'] Heading level that fits the page outline.
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
function CardTitleRender({ as = 'h3', className = '', children, id }, ref) {
	let Tag = as;
	if (!CARD_TITLE_TAGS.includes(as)) {
		const given = typeof as === 'string' ? `"${as}"` : `component ${as?.displayName || as?.name || as?.render?.name || '(anonymous)'}`;
		console.warn(`CardTitle: ${given} is not an allowed tag (${CARD_TITLE_TAGS.join(', ')}); rendering <h3> instead.`);
		Tag = 'h3';
	}

	const classes = `tu-base tu-card__title ${className}`.trim();

	return (
		<Tag ref={ref} className={classes} id={id}>
			{children}
		</Tag>
	);
}

export const CardTitle = forwardRef(CardTitleRender);

/**
 * Secondary text under the title, 14 ink-3.
 *
 * @param {object} props
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
function CardDescriptionRender({ className = '', children, id }, ref) {
	const classes = `tu-base tu-card__description ${className}`.trim();

	return (
		<p ref={ref} className={classes} id={id}>
			{children}
		</p>
	);
}

export const CardDescription = forwardRef(CardDescriptionRender);

/**
 * Main body of the card.
 *
 * @param {object} props
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
function CardContentRender({ className = '', children, id }, ref) {
	const classes = `tu-base tu-card__content ${className}`.trim();

	return (
		<div ref={ref} className={classes} id={id}>
			{children}
		</div>
	);
}

export const CardContent = forwardRef(CardContentRender);

/**
 * Bottom row with a soft top line, for actions or meta.
 *
 * @param {object} props
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
function CardFooterRender({ className = '', children, id }, ref) {
	const classes = `tu-base tu-card__footer ${className}`.trim();

	return (
		<div ref={ref} className={classes} id={id}>
			{children}
		</div>
	);
}

export const CardFooter = forwardRef(CardFooterRender);

/**
 * Thin strip with a label at each end, separated by a bottom border. Pass two children.
 *
 * @param {object} props
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
function CardMetaRender({ className = '', children, id }, ref) {
	const classes = `tu-base tu-card__meta ${className}`.trim();

	return (
		<div ref={ref} className={classes} id={id}>
			{children}
		</div>
	);
}

export const CardMeta = forwardRef(CardMetaRender);

/**
 * Preview area for feature cards: stripes over the `--cat` tint, min height 150.
 *
 * @param {object} props
 * @param {string} [props.className='']
 * @param {React.ReactNode} [props.children]
 */
function CardPreviewRender({ className = '', children, id }, ref) {
	const classes = `tu-base tu-card__preview tu-stripes ${className}`.trim();

	return (
		<div ref={ref} className={classes} id={id}>
			{children}
		</div>
	);
}

export const CardPreview = forwardRef(CardPreviewRender);
