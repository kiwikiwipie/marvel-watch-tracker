/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        marvel: '#b5091d',
        'marvel-hover': '#900717',
      }
    },
  },
  plugins: [],
}