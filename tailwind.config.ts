import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary:  '#E84000',
        secondary: '#FFCA28',
        cream:    '#F5EDD6',
        surface:  '#FFF5E0',
        dark:     '#1C1818',
        'dark-2': '#2A2020',
      },
      fontFamily: {
        sans:    ['Open Sans', 'system-ui', 'sans-serif'],
        heading: ['Montserrat', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, #C42000, #E84000 45%, #FFA500)',
      },
      animation: {
        'float':     'float 6s ease-in-out infinite',
        'marquee':   'marquee 45s linear infinite',
        'scroll-y':  'scrollY 1.6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-14px)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        scrollY: {
          '0%':        { opacity: '1', transform: 'translateY(0)' },
          '100%':      { opacity: '0', transform: 'translateY(10px)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
