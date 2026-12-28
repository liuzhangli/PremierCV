const ink = '#281A13'
const muted = '#60483B'
const secondary = '#765F52'
const paper = '#FBF5EA'
const cream = '#F8ECDF'
const warmBeige = '#F3E1CF'
const line = '#DFC1A9'
const orange = '#F47B36'
const clay = '#A33B17'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        sans:    ['Archivo', 'system-ui', 'sans-serif'],
        mono:    ['"Spline Sans Mono"', 'monospace'],
        hand:    ['Caveat', 'cursive'],
        // Legacy aliases → mapped to new fonts
        nunito:  ['Archivo', 'sans-serif'],
        inter:   ['Archivo', 'sans-serif'],
      },

      colors: {
        vermilion: orange,
        ink:   { DEFAULT: ink, soft: muted, mid: secondary },
        paper: { DEFAULT: paper, 2: cream },
        line,
        valid: '#2F7D4F',

        cream,
        warmbeige: warmBeige,
        parchment: paper,
        warmtan:   line,
        walnut:    ink,
        driftwood: secondary,
        rust: {
          DEFAULT: clay,
          dark:    '#7D2D15',
          light:   '#FFE5D1',
        },
        caramel:   '#E8B44A',
        espresso:  muted,
        terraclay: '#A83D34',
      },

      boxShadow: {
        hard:         '7px 7px 0 #1B1A17',
        'hard-sm':    '4px 4px 0 #1B1A17',
        'hard-red':   '8px 8px 0 #E8431E',
        'hard-red-sm':'5px 5px 0 #E8431E',
        soft:         '0 2px 8px rgba(27,26,23,0.08)',
        card:         '0 4px 16px rgba(27,26,23,0.09)',
        'card-up':    '0 8px 28px rgba(27,26,23,0.14)',
        'btn-rust':   '0 4px 0 #C73518',
        'btn-beige':  '0 4px 0 #E2D9C6',
      },

      backgroundImage: {
        riso: 'radial-gradient(rgba(255,107,53,0.18) 1.2px, transparent 1.2px)',
      },
      backgroundSize: { riso: '7px 7px' },

      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },

      animation: {
        pop:            'pop 0.25s cubic-bezier(0.34,1.56,0.64,1)',
        'bounce-check': 'bounceCheck 0.45s cubic-bezier(0.34,1.56,0.64,1)',
        'fade-up':      'fadeUp 0.3s ease-out',
        'slide-up':     'slideUp 0.35s cubic-bezier(0.22,1,0.36,1)',
        enter:          'slideDown 0.25s ease-out',
      },
      keyframes: {
        pop: {
          '0%':   { transform: 'scale(0.75)', opacity: '0' },
          '100%': { transform: 'scale(1)',    opacity: '1' },
        },
        bounceCheck: {
          '0%':   { transform: 'scale(0)',    opacity: '0' },
          '55%':  { transform: 'scale(1.15)', opacity: '1' },
          '100%': { transform: 'scale(1)',    opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          from: { opacity: '0', transform: 'translateY(-8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
