/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'coinbase': {
          blue: '#0052FF',
          orange: '#FF9500',
        },
      },
    },
  },
  plugins: [],
}