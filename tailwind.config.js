/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: '#fff8ec',
          sand: '#f6e3c4',
          gold: '#dca74d',
          citrus: '#ef8f32',
          terracotta: '#b8673f',
          espresso: '#34271e',
          sage: '#879b72',
          ink: '#34271e',
        },
      },
      boxShadow: {
        soft: '0 26px 80px rgba(52, 39, 30, 0.14)',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
