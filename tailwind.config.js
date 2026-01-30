// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,js,ts,jsx,tsx}',
    // ... configure content paths manually
  ],
 theme: {
  extend: {
    fontFamily: {
      inter: ['Inter', 'sans-serif'],
      monoAlpha: ['"HM Alpha Mono"', 'monospace'],
    },
    colors: {
      ledgerBlack: '#000000',
      ledgerGray: '#C1C1C1',
      ledgerPurple: '#D4A0FF',
      ledgerOrange: '#FF5300',
      ledgerNavy: '#001B3C',
      ledgerWhite: '#F5F5F5',
    },
  },
},

  plugins: [
    require('@tailwindcss/forms'),
    // ... other plugins
  ],
};
