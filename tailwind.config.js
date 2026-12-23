/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        light: {
          bg: '#F7FAFF',
          surface: '#FFFFFF',
          primary: '#174A83',
          secondary: '#4B91C8',
          accent: '#C7A45B',
          ink: '#172B45',
          muted: '#64748B',
          border: '#E2E8F0',
        },
        dark: {
          bg: '#080B14',
          surface: '#101A2B',
          card: '#121D30',
          primary: '#448AFF',
          secondary: '#9B5CFF',
          cyan: '#22D3EE',
          accent: '#D8B56D',
          ink: '#F8FAFC',
          muted: '#A5B4C7',
          border: '#24344B',
        },
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        aurora: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'marquee-reverse': 'marquee-reverse 36s linear infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        aurora: 'aurora 12s ease infinite',
      },
    },
  },
  plugins: [],
};
