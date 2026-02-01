import React from 'react';

/**
 * Card Component
 * 
 * A minimalist card with border by default and shadow on hover.
 * Follows the design spec with 1.5rem padding and smooth hover transitions.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {Object} props.rest - Additional props passed to div element
 */
const Card = ({
    children,
    className = '',
    ...props
}) => {
    const cardStyles = `
    bg-surface
    border border-border-light
    rounded-lg
    p-6
    transition-shadow duration-300 ease-in-out
    hover:shadow-card-hover
    dark:bg-dark-surface
    dark:border-dark-border
  `;

    return (
        <div
            className={`${cardStyles} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

/**
 * CardHeader Component
 * Optional header section for Card
 */
const CardHeader = ({ children, className = '' }) => (
    <div className={`mb-4 ${className}`}>
        {children}
    </div>
);

/**
 * CardTitle Component
 * Title element for Card
 */
const CardTitle = ({ children, className = '' }) => (
    <h3 className={`text-lg font-semibold text-text-primary dark:text-dark-text ${className}`}>
        {children}
    </h3>
);

/**
 * CardDescription Component
 * Description text for Card
 */
const CardDescription = ({ children, className = '' }) => (
    <p className={`text-sm text-gray-500 dark:text-gray-400 mt-1 ${className}`}>
        {children}
    </p>
);

/**
 * CardContent Component
 * Main content area for Card
 */
const CardContent = ({ children, className = '' }) => (
    <div className={`${className}`}>
        {children}
    </div>
);

/**
 * CardFooter Component
 * Optional footer section for Card
 */
const CardFooter = ({ children, className = '' }) => (
    <div className={`mt-4 pt-4 border-t border-border-light dark:border-dark-border ${className}`}>
        {children}
    </div>
);

export {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter
};

export default Card;
