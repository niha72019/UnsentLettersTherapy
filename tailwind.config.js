/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: {
          900: '#2a1033',
          800: '#3a1845',
          700: '#4a2058',
          600: '#5c2a6e',
        },
        rose: {
          400: '#c85b7c',
          300: '#d87a95',
          200: '#e8a5b8',
          100: '#f4d5de',
        },
        cream: '#faf1e6',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
