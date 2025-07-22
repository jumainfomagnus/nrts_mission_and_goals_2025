/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'northern-blue': '#003366',
        'northern-green': '#006633',
        'northern-gold': '#FFD700',
        'northern-light-blue': '#E6F3FF',
        'northern-gray': '#F5F5F5',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
