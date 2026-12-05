import { forwardRef } from 'react';
import { ArrowLeftIcon } from '../../icons';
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
 * @param {string} [props.menuLabel='Menu'] Text of the menu button.
 * @param {string} [props.className='']
 */
export const TopBar = forwardRef(function TopBar(
	{
		back,
		breadcrumb,
		actions,
		onMenuClick,
		menuOpen = false,
		menuControls,
		menuLabel = 'Menu',
		className = '',
		...rest
	},
	ref,
) {
	return (
		<header ref={ref} className={`tu-topbar ${className}`.trim()} {...rest}>
			{onMenuClick && (
				<button
					type="button"
					className="tu-topbar__menu"
					aria-expanded={menuOpen}
					aria-controls={menuControls}
					onClick={onMenuClick}
				>
					{menuLabel}
				</button>
			)}
			{back && (
				<a className="tu-topbar__back" href={back.href}>
					<ArrowLeftIcon />
					<span>{back.label}</span>
				</a>
			)}
			{/* TODO: swap for <Label> once issue #5 is merged. */}
			{breadcrumb && <span className="tu-topbar__crumb">{breadcrumb}</span>}
			{actions && <div className="tu-topbar__actions">{actions}</div>}
		</header>
	);
});
