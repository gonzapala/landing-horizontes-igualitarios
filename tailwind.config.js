/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        verde: {
          oscuro: '#0E5E33',
          medio: '#408F59',
          claro: '#e8f5ee',
          hover: '#0a4a28',
        },
        crema: '#F5F5EE',
        'text-dark': '#1a2e1f',
        'text-mid': '#4a6652',
        'text-light': '#7a9985',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
