/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    primary: '#78BBFF',
                    navy: '#050F2A',
                    ice: '#F2FDFF',
                    lavender: '#B8A9FF',
                }
            }
        },
    },
    plugins: [],
}
