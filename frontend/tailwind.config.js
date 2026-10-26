/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#1B1B2F',
        paper: '#FAFAF9',
        line: '#E4E2DD',
        plum: {
          50: '#F4F0FB',
          100: '#E6DCF5',
          400: '#7C5CBF',
          500: '#5E3FA8',
          600: '#4B2F8C',
          700: '#3A2470',
        },
        slate: {
          450: '#7C88A1',
        },
        moss: '#2F6E4E',
        rust: '#B3452B',
      },
      maxWidth: {
        prose: '68ch',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        spin: {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.4s ease-out',
      },
    },
  },
  plugins: [],
}
