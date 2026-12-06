import { forwardRef } from 'react';
import { SearchIcon } from '../../icons';
import './SearchTrigger.css';

/**
 * Field-styled `<button>` that asks the app to open its search. It fills the width of its container.
 * There is no keyboard shortcut; what opens is up to the app. Enter and Space work through the native button.
 * `ref` and every other prop (e.g. `aria-haspopup`) go on the `<button>`.
 *
 * @param {object} props
 * @param {string} [props.placeholder='Search everything'] Text shown in the field; also the accessible name.
 * @param {(event: React.MouseEvent) => void} [props.onOpen] Called on click.
 * @param {boolean} [props.disabled=false]
 * @param {string} [props.className='']
 */
export const SearchTrigger = forwardRef(function SearchTrigger(
	{ placeholder = 'Search everything', onOpen, disabled = false, onClick, className = '', ...rest },
	ref,
) {
	const handleClick = (event) => {
		if (onClick) {
			onClick(event);
		}
		if (onOpen) {
			onOpen(event);
		}
	};

	return (
		<button
			ref={ref}
			type="button"
			disabled={disabled}
			className={`tu-search-trigger ${className}`.trim()}
			onClick={handleClick}
			{...rest}
		>
			<SearchIcon className="tu-search-trigger__icon" />
			<span className="tu-search-trigger__placeholder">{placeholder}</span>
		</button>
	);
});
