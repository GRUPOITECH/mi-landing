/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./aviso-legal.html", "./privacidad.html", "./script.js"],
  theme: {
    extend: {
      colors: {
        principal: '#1a1a2e',
        secundario: '#16213e',
        acento: '#4361ee',
        'acento-hover': '#3651d4',
        'acento-claro': '#6b86f5',
        'fondo-oscuro': '#10101f',
        info: '#0ea5e9',
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        md: '8px',
        lg: '12px',
      },
      backgroundImage: {
        'degradado-principal': 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 500ms ease-out',
        'slide-in-up': 'slideInUp 300ms ease-out both',
        'slide-down': 'slideDown 300ms ease-out',
      },
    },
  },
  plugins: [],
}
