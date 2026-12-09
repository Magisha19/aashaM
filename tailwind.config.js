/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#06172E',
        deep: '#0A2140',
        cyan: { DEFAULT: '#35B9E8', ice: '#8DDCFF' },
        silver: '#B8C7D8',
      },
      fontFamily: {
        display: ['"Anton"', 'Impact', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
