/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      /* ── Typographie ─────────────────────────────────────────────
         Nunito remplace Inter comme police sans-serif par défaut.
         Arrondie, amicale, très lisible même en petit corps.
      ─────────────────────────────────────────────────────────── */
      fontFamily: {
        nunito: ['Nunito', 'sans-serif'],
        inter:  ['Inter', 'sans-serif'],
        sans:   ['Nunito', 'sans-serif'],   // override du sans par défaut
      },

      /* ── Palette chaleureuse ────────────────────────────────────
         Beige domine, orange seulement sur les actions clés.
         Noms sans collision avec les couleurs Tailwind existantes.
      ─────────────────────────────────────────────────────────── */
      colors: {
        // Neutres beige (la base)
        cream:     '#FAF5EC',   // fond de page
        warmbeige: '#F1E7D6',   // surfaces, séparateurs
        parchment: '#FFFDF8',   // cartes, champs de saisie
        warmtan:   '#E6DBC9',   // bordures
        walnut:    '#3A332B',   // texte principal
        driftwood: '#8B8070',   // texte secondaire / placeholder

        // Orange (accent principal — actions importantes uniquement)
        rust: {
          DEFAULT: '#F47B36',
          dark:    '#D9621C',   // ombre du bouton
          light:   '#FCE7D5',   // fonds de tags, survols
        },

        // Touches secondaires (petites doses)
        caramel:   '#E8B44A',   // ambre pour détails
        espresso:  '#5C4A38',   // brun profond : icônes, titres forts
        terraclay: '#D9534F',   // erreurs
      },

      /* ── Rayons ─────────────────────────────────────────────────
         Tout est arrondi. 16–24px pour les cartes, 12–14 pour les
         boutons, 999 pour les pills.
      ─────────────────────────────────────────────────────────── */
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },

      /* ── Ombres ─────────────────────────────────────────────────
         Basses et douces : elles donnent du relief sans flasher.
      ─────────────────────────────────────────────────────────── */
      boxShadow: {
        soft:       '0 2px 8px rgba(58, 51, 43, 0.06)',
        card:       '0 4px 16px rgba(58, 51, 43, 0.07)',
        'card-up':  '0 8px 28px rgba(58, 51, 43, 0.13)',
        // Boutons Duolingo-style : ombre basse solide
        'btn-rust':  '0 4px 0 #D9621C',
        'btn-beige': '0 4px 0 #E6DBC9',
      },

      /* ── Animations ─────────────────────────────────────────────
         Légères et courtes. Jamais de distraction.
      ─────────────────────────────────────────────────────────── */
      animation: {
        'pop':          'pop 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'bounce-check': 'bounceCheck 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'fade-up':      'fadeUp 0.3s ease-out',
        'slide-up':     'slideUp 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        'enter':        'slideDown 0.25s ease-out',   // sections dynamiques
      },
      keyframes: {
        pop: {
          '0%':   { transform: 'scale(0.75)', opacity: '0' },
          '100%': { transform: 'scale(1)',    opacity: '1' },
        },
        bounceCheck: {
          '0%':   { transform: 'scale(0)',   opacity: '0' },
          '55%':  { transform: 'scale(1.15)',opacity: '1' },
          '100%': { transform: 'scale(1)',   opacity: '1' },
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
