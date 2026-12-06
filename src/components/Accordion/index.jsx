import { forwardRef, useId, useState } from 'react';
import { ChevronDownIcon, MinusIcon, PlusIcon } from '../../icons';
import './Accordion.css';

/**
 * Disclosure list. Each trigger is a button that shows or hides its panel.
 *
 * @param {object} props
 * @param {{id: string, title: React.ReactNode, meta?: React.ReactNode, icon?: React.ReactNode, content: React.ReactNode}[]} props.items
 * @param {'single'|'multiple'} [props.type='single'] Whether opening a row closes the others.
 * @param {string[]} [props.defaultOpen=[]] Ids open on first render (only the first is used with `type="single"`).
 * @param {'contained'|'separate'} [props.variant='contained'] One card with dividers, or one card per row.
 * @param {(openIds: string[]) => void} [props.onChange] Called with the ids open after a toggle.
 * @param {string} [props.className='']
 */
function AccordionRender(
	{
		items,
		type = 'single',
		defaultOpen = [],
		variant = 'contained',
		onChange,
		className = '',
		id
	},
	ref,
) {
	const baseId = useId();
	const [openIds, setOpenIds] = useState(() => (type === 'single' ? defaultOpen.slice(0, 1) : defaultOpen));

	const toggle = (id) => {
		let next;
		if (openIds.includes(id)) {
			next = openIds.filter((openId) => openId !== id);
		} else if (type === 'single') {
			next = [id];
		} else {
			next = [...openIds, id];
		}
		setOpenIds(next);
		if (onChange) {
			onChange(next);
		}
	};

	const classes = `tu-base tu-accordion ${className}`.trim();

	return (
		<div ref={ref} className={classes} data-variant={variant} id={id}>
			{items.map((item) => {
				const open = openIds.includes(item.id);
				const triggerId = `${baseId}-${item.id}-trigger`;
				const panelId = `${baseId}-${item.id}-panel`;

				return (
					<div key={item.id} className="tu-accordion__item tu-press">
						<button
							type="button"
							id={triggerId}
							className="tu-accordion__trigger"
							aria-expanded={open}
							aria-controls={panelId}
							onClick={() => toggle(item.id)}
						>
							{item.icon}
							<span className="tu-accordion__title">{item.title}</span>
							{item.meta ? <span className="tu-accordion__meta">{item.meta}</span> : null}
							{variant === 'separate' ? (
								<span className="tu-accordion__toggle" aria-hidden="true">
									{open ? <MinusIcon size={14} /> : <PlusIcon size={14} />}
								</span>
							) : (
								<ChevronDownIcon className="tu-accordion__chevron" />
							)}
						</button>
						{/* React 18 has no boolean `inert` prop; an empty string sets the attribute, undefined removes it. */}
						<div
							id={panelId}
							className="tu-accordion__panel"
							role="region"
							aria-labelledby={triggerId}
							inert={open ? undefined : ''}
						>
							<div className="tu-accordion__clip">
								<div className="tu-accordion__content">{item.content}</div>
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
}

export const Accordion = forwardRef(AccordionRender);
