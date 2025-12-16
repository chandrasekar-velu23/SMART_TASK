/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        handwriting: ['Patrick Hand', 'cursive'],
        sans: ['Inter', 'Roboto', 'sans-serif'],
      },
      rotate: {
        '-2': '-2deg',
      },
    },
  },
  plugins: [],
}
