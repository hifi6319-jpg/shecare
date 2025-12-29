/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    light: '#34d399', // 10b981 variant
                    DEFAULT: '#10b981',
                    dark: '#059669',
                },
                secondary: {
                    DEFAULT: '#f59e0b',
                },
                dark: '#0f172a',
                light: '#f0fdf4',
            }
        },
    },
    plugins: [],
}
