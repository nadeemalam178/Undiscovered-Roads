/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Outfit"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: {
          50: '#FDFCFA',
          100: '#FAF8F4',
          200: '#F2EEE6',
          300: '#E5DFD3',
        },
        charcoal: {
          950: '#0A0B0D',
          900: '#111215',
          850: '#17191D',
          800: '#1F2227',
          700: '#2D3138',
          600: '#454A54',
          500: '#656C78',
          400: '#8F96A3',
          300: '#B8BDC7',
          200: '#DFE1E6',
          100: '#F2F3F5',
          50: '#F8F8F7',
        },
      },
      letterSpacing: {
        editorial: '0.2em',
        widest2: '0.28em',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      animation: {
        'spin-slow': 'spin 90s linear infinite',
        'spin-reverse-slow': 'spinReverse 120s linear infinite',
      },
      keyframes: {
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
      },
    },
  },
  plugins: [],
};
