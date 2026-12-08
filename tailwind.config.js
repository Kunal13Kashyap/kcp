/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#101C2C',
          50: '#E9EEF3',
          100: '#C9D5E0',
          200: '#9BAEC1',
          300: '#6E88A1',
          400: '#46637E',
          500: '#2A435C',
          600: '#1B3049',
          700: '#101C2C',
          800: '#0B1522',
          900: '#070E17',
          950: '#04080E',
        },
        slate: {
          dark: '#171C22',
          grey: '#A7ADB4',
        },
        paper: {
          DEFAULT: '#F4F3EF',
          dark: '#E9E8E2',
          light: '#FAF9F6',
        },
        accent: {
          DEFAULT: '#3A8DCE',
          50: '#EAF4FB',
          100: '#D2E7F5',
          200: '#A5CEF1',
          300: '#78B5EC',
          400: '#5A9FE0',
          500: '#3A8DCE',
          600: '#2E76B0',
          700: '#245E8C',
          800: '#1A4567',
          900: '#123049',
        },
      },
      fontFamily: {
        display: ['"Archivo"', '"Inter"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.75rem, 7vw, 6.5rem)', { lineHeight: '1.02', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-lg': ['clamp(2.25rem, 5vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-md': ['clamp(1.875rem, 3.5vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-sm': ['clamp(1.5rem, 2.5vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
      },
      spacing: {
        section: 'clamp(4rem, 10vw, 9rem)',
        'section-sm': 'clamp(3rem, 7vw, 6rem)',
      },
      letterSpacing: {
        eyebrow: '0.22em',
      },
    },
  },
  plugins: [],
};
