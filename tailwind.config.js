/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Ivory & linen base
        cream: {
          50: '#FDFBF7',
          100: '#F7F3EC',
          200: '#EFE8DC',
          300: '#E2D8C7',
        },
        // Champagne / antique gold: the signature accent
        gold: {
          100: '#F6EFE3',
          200: '#EBDDC4',
          300: '#DCC59E',
          400: '#C4A574',
          500: '#A8834C',
          600: '#8A6A3B',
          700: '#6E5430',
        },
        // Warm greige for quiet secondary tones
        taupe: {
          100: '#F1EEEA',
          200: '#E3DDD5',
          300: '#CFC6BA',
          400: '#A89A8A',
          500: '#7D6F62',
          600: '#5F544A',
        },
        // Espresso: text and dark sections
        cocoa: {
          300: '#BDB2A8',
          400: '#978A80',
          500: '#75685F',
          600: '#574B45',
          700: '#3D3430',
          800: '#2A2320',
          900: '#1A1512',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        // Accent lines: elegant serif italic (was handwriting)
        hand: ['"Fraunces"', 'Georgia', 'serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        soft: '0 10px 40px -14px rgba(26, 21, 18, 0.16)',
        lift: '0 30px 70px -24px rgba(26, 21, 18, 0.32)',
        glow: '0 0 0 6px rgba(168, 131, 76, 0.16)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(var(--r, 0deg))' },
          '50%': { transform: 'translateY(-14px) rotate(var(--r, 0deg))' },
        },
        blob: {
          '0%, 100%': { borderRadius: '42% 58% 62% 38% / 45% 42% 58% 55%' },
          '50%': { borderRadius: '58% 42% 38% 62% / 55% 58% 42% 45%' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        wordUp: {
          from: { opacity: '0', transform: 'translateY(60%)' },
          to: { opacity: '1', transform: 'none' },
        },
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'none' },
        },
        zoomIn: {
          from: { opacity: '0', transform: 'scale(.96)' },
          to: { opacity: '1', transform: 'none' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-6deg)' },
          '50%': { transform: 'rotate(6deg)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '.55' },
          '100%': { transform: 'scale(1.7)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        blob: 'blob 12s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
        'word-up': 'wordUp .6s cubic-bezier(.2,.7,.2,1) both',
        'fade-in': 'fadeIn .7s cubic-bezier(.2,.7,.2,1) both',
        'zoom-in': 'zoomIn .35s cubic-bezier(.2,.7,.2,1) both',
        wiggle: 'wiggle 2.4s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2s cubic-bezier(.2,.7,.2,1) infinite',
      },
    },
  },
  plugins: [],
};
