/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
  ],
  theme: {
    extend: {
      colors: {
        principal: '#1a1a2e',
        secundario: '#16213e',
        acento: '#4361ee',
        'acento-hover': '#3651d4',
        'acento-claro': '#6b86f5',
        'fondo-oscuro': '#10101f',
        'info': '#0ea5e9',
      },
      fontFamily: {
        'inter': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
