import { forwardRef, useEffect, useId, useRef } from 'react';
import { XIcon } from '../../icons';
import './Sidebar.css';

/**
 * App-shell navigation column. 248px wide from 768px up; below that it is an
 * off-canvas drawer controlled by `open` and `onClose`. When it opens, focus moves
 * to its close button; Escape, the close button and the scrim call `onClose`, and
 * focus returns to whatever had it before (usually the TopBar menu button).
 *
 * `className`, `ref`, `id` and `onKeyDown` go to the `<aside>` root. Pass an `id` and give
 * the same id to TopBar's `menuControls`.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.header] Content pinned to the top, e.g. a logo.
 * @param {React.ReactNode} [props.footer] Content pinned to the bottom.
 * @param {React.ReactNode} [props.children] SidebarGroup elements.
 * @param {string} [props.label='Main'] Accessible name of the inner `<nav>`.
 * @param {boolean} [props.open=false] Drawer open state below 768px.
 * @param {() => void} [props.onClose] Called when the drawer asks to close.
 * @param {string} [props.closeLabel='Close navigation'] Accessible name of the drawer close button.
 * @param {(event: React.KeyboardEvent) => void} [props.onKeyDown] Runs before the Escape handling.
 * @param {string} [props.id]
 * @param {string} [props.className='']
 */
function SidebarRender(
	{
		header,
		footer,
		children,
		label = 'Main',
		open = false,
		onClose,
		closeLabel = 'Close navigation',
		onKeyDown,
		id,
		className = '',
	},
	ref,
) {
	const closeRef = useRef(null);

	useEffect(() => {
		if (!open) {
			return undefined;
		}
		const previous = document.activeElement;
		closeRef.current.focus();
		return () => {
			if (previous && typeof previous.focus === 'function') {
				previous.focus();
			}
		};
	}, [open]);

	function handleKeyDown(event) {
		if (onKeyDown) {
			onKeyDown(event);
		}
		if (event.key === 'Escape' && open && onClose) {
			event.stopPropagation();
			onClose();
		}
	}

	const classes = `tu-sidebar ${className}`.trim();

	return (
		<>
			<aside
				ref={ref}
				id={id}
				className={classes}
				data-open={open || undefined}
				onKeyDown={handleKeyDown}
			>
				<div className="tu-sidebar__top">
					<div className="tu-sidebar__header">{header}</div>
					<button
						ref={closeRef}
						type="button"
						className="tu-sidebar__close"
						aria-label={closeLabel}
						onClick={onClose}
					>
						<XIcon />
					</button>
				</div>
				<nav className="tu-sidebar__nav" aria-label={label}>
					{children}
				</nav>
				{footer ? <div className="tu-sidebar__footer">{footer}</div> : null}
			</aside>
			{/* Pointer-only shortcut; keyboard users have Escape and the close button. */}
			<button
				type="button"
				className="tu-sidebar__scrim"
				data-open={open || undefined}
				tabIndex={-1}
				aria-hidden="true"
				onClick={onClose}
			/>
		</>
	);
}

export const Sidebar = forwardRef(SidebarRender);

/**
 * A labelled group of SidebarItems. Renders a `role="group"` with a list.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.label] Group heading, shown in the Label style.
 * @param {React.ReactNode} [props.children] SidebarItem elements.
 * @param {string} [props.className='']
 */
function SidebarGroupRender(
	{ label, children, className = '', id },
	ref,
) {
	const labelId = useId();

	const classes = `tu-sidebar-group ${className}`.trim();

	return (
		<div
			ref={ref}
			role="group"
			aria-labelledby={label ? labelId : undefined}
			className={classes}
			id={id}
		>
			{/* TODO: swap for <Label> once issue #5 is merged. */}
			{label ? <span id={labelId} className="tu-sidebar-group__label">{label}</span> : null}
			<ul className="tu-sidebar-group__list">{children}</ul>
		</div>
	);
}

export const SidebarGroup = forwardRef(SidebarGroupRender);

/**
 * One navigation link in a SidebarGroup. Renders an `<li>` holding the link; the
 * link is the element that receives `className`, `ref`, `id` and `onClick`.
 * Sub-links in `children` are shown only while `active`.
 *
 * @param {object} props
 * @param {React.ReactNode} [props.icon] 16px icon, or the icon inside the tile when `tile` is set.
 * @param {string} [props.tile] Show the icon in a 20px tile of this colour: 'cat' or a pastel token name ('mint', 'coral', ...).
 * @param {React.ReactNode} props.label Link text.
 * @param {React.ReactNode} [props.count] Mono count on the right.
 * @param {boolean} [props.active=false] Current page: cat background and `aria-current="page"`.
 * @param {string} [props.href]
 * @param {boolean} [props.disabled=false] Removes the href and sets `aria-disabled`.
 * @param {(event: React.MouseEvent<HTMLAnchorElement>) => void} [props.onClick]
 * @param {React.ReactNode} [props.children] Sub-links (`<a>` elements), shown when active.
 * @param {string} [props.id]
 * @param {string} [props.className='']
 */
function SidebarItemRender(
	{
		icon,
		tile,
		label,
		count,
		active = false,
		href,
		disabled = false,
		onClick,
		children,
		id,
		className = '',
	},
	ref,
) {
	const tileStyle = tile && tile !== 'cat' ? { '--cat': `var(--${tile})` } : undefined;

	const classes = `tu-sidebar-item ${className}`.trim();

	return (
		<li className="tu-sidebar-group__entry">
			<a
				ref={ref}
				id={id}
				className={classes}
				href={disabled ? undefined : href}
				onClick={onClick}
				role={disabled ? 'link' : undefined}
				aria-disabled={disabled || undefined}
				aria-current={active ? 'page' : undefined}
			>
				{icon && !tile ? <span className="tu-sidebar-item__icon">{icon}</span> : null}
				{/* TODO: swap for <IconTile size={20}> once issue #7 is merged. */}
				{icon && tile ? <span className="tu-sidebar-item__tile" style={tileStyle}>{icon}</span> : null}
				<span className="tu-sidebar-item__label">{label}</span>
				{count !== undefined && count !== null ? (
					<span className="tu-sidebar-item__count">{count}</span>
				) : null}
			</a>
			{active && children ? <div className="tu-sidebar-item__subs">{children}</div> : null}
		</li>
	);
}

export const SidebarItem = forwardRef(SidebarItemRender);
