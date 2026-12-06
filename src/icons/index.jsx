import { forwardRef } from 'react';

/**
 * Base for every icon: 24×24 viewBox, stroke = currentColor, decorative by default.
 * Pass `aria-hidden={false}` with an `aria-label` to make an icon meaningful.
 *
 * Also takes `aria-hidden` (default true) and `aria-label`.
 *
 * @param {object} props
 * @param {number} [props.size=16] Width and height in px.
 * @param {number} [props.strokeWidth=2]
 * @param {string} [props.className]
 */
function IconRender(
	{ size = 16, strokeWidth = 2, className, 'aria-hidden': ariaHidden = true, 'aria-label': ariaLabel, children },
	ref,
) {
	return (
		<svg
			ref={ref}
			xmlns="http://www.w3.org/2000/svg"
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={strokeWidth}
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
			aria-hidden={ariaHidden}
			aria-label={ariaLabel}
			focusable="false"
		>
			{children}
		</svg>
	);
}

const Icon = forwardRef(IconRender);

/**
 * @typedef {object} IconProps
 * @property {number} [size=16] Width and height in px.
 * @property {number} [strokeWidth=2]
 * @property {string} [className]
 */

/**
 * @param {string} name
 * @param {React.ReactNode} paths
 * @returns {React.ForwardRefExoticComponent<IconProps & React.RefAttributes<SVGSVGElement>>}
 */
function make(name, paths) {
	const C = forwardRef(({ size, strokeWidth, className, 'aria-hidden': ariaHidden, 'aria-label': ariaLabel }, ref) => (
		<Icon
			ref={ref}
			size={size}
			strokeWidth={strokeWidth}
			className={className}
			aria-hidden={ariaHidden}
			aria-label={ariaLabel}
		>
			{paths}
		</Icon>
	));
	C.displayName = name;
	return C;
}

export const SearchIcon = make('SearchIcon', <>
	<circle cx="11" cy="11" r="7" />
	<path d="m20 20-3.5-3.5" />
</>);

export const ChevronDownIcon = make('ChevronDownIcon', <path d="m6 9 6 6 6-6" />);

export const ChevronRightIcon = make('ChevronRightIcon', <path d="m9 6 6 6-6 6" />);

export const ArrowLeftIcon = make('ArrowLeftIcon', <path d="M19 12H5m6-6-6 6 6 6" />);

export const PlusIcon = make('PlusIcon', <path d="M12 5v14M5 12h14" />);

export const MinusIcon = make('MinusIcon', <path d="M5 12h14" />);

export const CheckIcon = make('CheckIcon', <path d="m5 12.5 4.5 4.5L19 7.5" />);

export const MenuIcon = make('MenuIcon', <path d="M4 7h16M4 12h16M4 17h16" />);

export const XIcon = make('XIcon', <path d="m6 6 12 12M18 6 6 18" />);

export const HomeIcon = make('HomeIcon', <>
	<path d="M4 10.5 12 4l8 6.5" />
	<path d="M6 9v11h12V9" />
	<path d="M10 20v-6h4v6" />
</>);

export const ClockIcon = make('ClockIcon', <>
	<circle cx="12" cy="12" r="8.5" />
	<path d="M12 7.5V12l3 2" />
</>);

export const StarIcon = make('StarIcon', (
	<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9Z" />
));

export const FileIcon = make('FileIcon', <>
	<path d="M14 3.5H7a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8Z" />
	<path d="M14 3.5V8h4.5" />
</>);

export const ReceiptIcon = make('ReceiptIcon', <>
	<path d="M6 3.5h12v17l-2.5-1.5-2 1.5-1.5-1.5-1.5 1.5-2-1.5L6 20.5Z" />
	<path d="M9 8.5h6M9 12h6M9 15.5h3" />
</>);

export const BriefcaseIcon = make('BriefcaseIcon', <>
	<rect x="3.5" y="7.5" width="17" height="12" rx="1.5" />
	<path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5" />
	<path d="M3.5 12.5h17" />
</>);
