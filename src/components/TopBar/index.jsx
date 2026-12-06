import { forwardRef } from 'react';
import { ArrowLeftIcon, MenuIcon } from '../../icons';
import './TopBar.css';

/**
 * 56px bar above the main content: back link and breadcrumb on the left, actions on
 * the right. When `onMenuClick` is given, a menu button shows below 768px to open
 * the Sidebar drawer.
 *
 * @param {object} props
 * @param {{ href: string, label: string }} [props.back] Back link.
 * @param {React.ReactNode} [props.breadcrumb] Breadcrumb text, shown in the Label style.
 * @param {React.ReactNode} [props.actions] Right-hand slot, e.g. buttons.
 * @param {() => void} [props.onMenuClick] Toggles the Sidebar drawer.
 * @param {boolean} [props.menuOpen=false] Whether the drawer is open (sets `aria-expanded`).
 * @param {string} [props.menuControls] Id of the Sidebar (sets `aria-controls`).
 * @param {string} [props.menuLabel='Open navigation'] Accessible name of the menu button.
 * @param {string} [props.className='']
 */
function TopBarRender(
	{
		back,
		breadcrumb,
		actions,
		onMenuClick,
		menuOpen = false,
		menuControls,
		menuLabel = 'Open navigation',
		className = '',
		...rest
	},
	ref,
) {
	const classes = `tu-topbar ${className}`.trim();

	return (
		<header ref={ref} className={classes} {...rest}>
			{onMenuClick ? (
				<button
					type="button"
					className="tu-topbar__menu"
					aria-expanded={menuOpen}
					aria-controls={menuControls}
					aria-label={menuLabel}
					onClick={onMenuClick}
				>
					<MenuIcon />
				</button>
			) : null}
			{back ? (
				<a className="tu-topbar__back" href={back.href}>
					<ArrowLeftIcon />
					<span>{back.label}</span>
				</a>
			) : null}
			{/* TODO: swap for <Label> once issue #5 is merged. */}
			{breadcrumb ? <span className="tu-topbar__crumb">{breadcrumb}</span> : null}
			{actions ? <div className="tu-topbar__actions">{actions}</div> : null}
		</header>
	);
}

export const TopBar = forwardRef(TopBarRender);
