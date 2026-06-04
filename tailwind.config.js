/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        // Bleu nuit — couleur principale du header et des accents profonds
        navy: {
          950: '#070E1A',
          900: '#0F172A',  // slate-900 (alias sémantique)
          800: '#1E293B',  // slate-800
          700: '#334155',  // slate-700
        },
        // Ambre — couleur d'accent des CTA
        brand: {
          DEFAULT: '#FBBF24', // amber-400
          hover:   '#F59E0B', // amber-500
          light:   '#FEF3C7', // amber-100
          dark:    '#92400E', // shadow color
        },
      },
      animation: {
        'float':     'float 3s ease-in-out infinite',
        'pop-in':    'popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'slide-up':  'slideUp 0.25s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-5px)' },
        },
        popIn: {
          from: { opacity: '0', transform: 'scale(0.7)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'amber-glow': '0 0 20px rgba(251, 191, 36, 0.35)',
        'blue-glow':  '0 0 20px rgba(37, 99, 235, 0.2)',
        'card-hover': '0 8px 24px rgba(15, 23, 42, 0.1)',
      },
    },
  },
  plugins: [],
}
