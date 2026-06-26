/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: '#2D6A4F',
        'mint-light': '#40916C',
        'mint-pale': '#95D5B2',
        cream: '#FDFBF7',
        dark: '#2B2D42',
        lavender: '#B8A9C9',
        gold: '#D4A373',
        'warm-gray': '#4A4A4A',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}