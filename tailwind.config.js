/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#007BFF',
                secondary: '#F8F9FA',
                tertiary: '#E9ECEF',
                surface: '#FFFFFF',
                'text-primary': '#212529',
                'border-light': '#DEE2E6',
                dark: {
                    primary: '#3B82F6',
                    secondary: '#1E1E1E',
                    tertiary: '#2D2D2D',
                    text: '#F8F9FA',
                    border: '#333333',
                    surface: '#121212',
                }
            },
            boxShadow: {
                'button': '0 1px 2px rgba(0, 0, 0, 0.05)',
                'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            },
            transitionProperty: {
                'button': 'background-color, border-color, color, box-shadow',
            }
        },
    },
    plugins: [],
}
