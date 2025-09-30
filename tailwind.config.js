import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        primary: '#005ea3',
        accent: '#00a4cc',
        backgroundLight: '#f7f7f7',
      },
      container: {
        center: true,
        padding: '1rem',
      },
    },
  },
  plugins: [],
}