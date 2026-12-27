/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050810',
          900: '#080D1A',
          850: '#0B1222',
          800: '#0F1830',
          700: '#16223F',
        },
        ink: {
          100: '#F4F6FB',
          300: '#C4CDDE',
          400: '#93A0B8',
          500: '#6B7893',
        },
        accent: {
          300: '#7FB4FF',
          400: '#5A9BFF',
          500: '#2E7FFF',
          600: '#1F63DB',
        },
        success: { 400: '#34D399', 500: '#10B981' },
        warning: { 400: '#FBBF24', 500: '#F59E0B' },
        error: { 400: '#F87171', 500: '#EF4444' },
      },
      fontFamily: {
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        '7.5xl': '84rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
