import React from 'react';

/**
 * Button Component
 * 
 * A minimalist button with outline and solid variants.
 * - Outline: 1px border + subtle shadow, fills with primary on active/click
 * - Solid: Filled with primary color by default
 * 
 * @param {Object} props
 * @param {'outline' | 'solid'} props.variant - Button style variant
 * @param {React.ReactNode} props.children - Button content
 * @param {string} props.className - Additional CSS classes
 * @param {Object} props.rest - Additional props passed to button element
 */
const Button = ({
    variant = 'outline',
    children,
    className = '',
    disabled = false,
    ...props
}) => {
    const baseStyles = `
    inline-flex items-center justify-center
    px-4 py-2
    font-medium text-sm
    rounded-md
    transition-all duration-200 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

    const variantStyles = {
        outline: `
      border border-border-light
      bg-transparent
      text-text-primary
      shadow-button
      hover:bg-secondary
      active:bg-primary active:text-white active:border-primary active:shadow-none
      dark:border-dark-border
      dark:text-dark-text
      dark:hover:bg-dark-tertiary
      dark:active:bg-dark-primary dark:active:border-dark-primary
    `,
        solid: `
      border border-transparent
      bg-primary
      text-white
      shadow-button
      hover:bg-blue-600
      active:bg-blue-700 active:shadow-none
      dark:bg-dark-primary
      dark:hover:bg-blue-500
      dark:active:bg-blue-600
    `
    };

    return (
        <button
            className={`${baseStyles} ${variantStyles[variant]} ${className}`}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
