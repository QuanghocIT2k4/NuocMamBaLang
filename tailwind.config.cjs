/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1A3A52',
          dark: '#0F2537',
        },
        turquoise: {
          DEFAULT: '#6BCBD5',
          light: '#A8E6ED',
        },
        gold: {
          DEFAULT: '#C9A961',
          light: '#E8D4A0',
        },
        cream: '#F5F1E8',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        vietnam: ['"Be Vietnam Pro"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
