/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        snjk: {
          navy: '#0B0F4A', // bleu nuit — titres, bandeaux, footer
          yellow: '#FDB913', // jaune/or — surlignage, boutons, bordures
          orange: '#F7A400', // orange — badge des dates
          red: '#E1251B', // rouge — mot « Thème », accents
          green: '#1E8E3E', // vert — chiffres des dates
          'green-dark': '#16702F', // vert foncé — fonds de boutons (contraste texte blanc)
          light: '#F2F3F7', // gris très clair — fonds de section
        },
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-6deg)' },
          '50%': { transform: 'rotate(-2deg)' },
        },
      },
      animation: {
        marquee: 'marquee 35s linear infinite',
        'fade-in': 'fade-in 200ms ease-out',
        wiggle: 'wiggle 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
