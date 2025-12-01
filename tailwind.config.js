/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'st-charles-primary': '#253B58',
        'st-charles-secondary': '#F48F1D',
        'st-charles-accent': '#394D67',
      },
    },
  },
  plugins: [],
};
