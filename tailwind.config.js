/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm milk & cream base
        cream: {
          50: '#FFFDF9',
          100: '#FFF8F1',
          200: '#FBEFE3',
          300: '#F5E2CF',
        },
        // Soft blush / rose — the signature "bud" colour
        blush: {
          100: '#FCEBE7',
          200: '#F8D9D2',
          300: '#F1BDB2',
          400: '#E89E92',
          500: '#D97B6F',
          600: '#BD5F55',
          700: '#9A4A43',
        },
        // Leaf / sage — the "little bud" stem
        sage: {
          100: '#EEF3EA',
          200: '#DCE7D5',
          300: '#BFD2B5',
          400: '#98B48B',
          500: '#6F8F63',
          600: '#56734C',
        },
        butter: {
          100: '#FFF6DB',
          200: '#FCEBB4',
          300: '#F6D987',
        },
        sky: {
          100: '#EAF2F8',
          200: '#D3E4F0',
          300: '#B2CFE3',
        },
        cocoa: {
          300: '#B7A39B',
          400: '#94807A',
          500: '#75625C',
          600: '#5A4741',
          700: '#45342F',
          800: '#33251F',
          900: '#231915',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Nunito"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(69, 52, 47, 0.18)',
        lift: '0 24px 60px -20px rgba(69, 52, 47, 0.30)',
        glow: '0 0 0 6px rgba(232, 158, 146, 0.18)',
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
