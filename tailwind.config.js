/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        cream: {
          50: '#fdfaf5',
          100: '#f9f0e0',
          200: '#f2ddb8',
          300: '#e8c48a',
          400: '#dba85a',
          500: '#c9903a',
        },
        espresso: {
          50: '#f7f0e8',
          100: '#ecdcc5',
          200: '#d4b48a',
          300: '#b8874f',
          400: '#8b5e2a',
          500: '#6b3f15',
          600: '#4a2a0a',
          700: '#2d1a06',
          800: '#1a0f03',
          900: '#0d0702',
        },
        roast: {
          light: '#c9a96e',
          medium: '#8b5e2a',
          dark: '#3d1f08',
        },
        amber: {
          warm: '#f59e0b',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'steam': 'steam 3s ease-in-out infinite',
        'pour': 'pour 1.5s ease-out forwards',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        steam: {
          '0%, 100%': { opacity: '0', transform: 'translateY(0) scaleX(1)' },
          '50%': { opacity: '0.6', transform: 'translateY(-20px) scaleX(1.3)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
