/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // ---- Blanc theme ----
        // Theme tokens keep their names so every component follows the theme:
        // "cream" = page surfaces (white / soft porcelain), "cocoa" = text (neutral near-black),
        // "gold" = champagne accent (100/200 tints, 500+ readable on white), "taupe" = quiet greys.
        cream: {
          50: '#FAF9F6',
          100: '#FFFFFF',
          200: '#F6F4F0',
          300: '#E8E4DD',
        },
        gold: {
          100: '#F8F3EA',
          200: '#EFE4CF',
          300: '#DCC398',
          400: '#C9A96E',
          500: '#B08D52',
          600: '#8F6F3B',
          700: '#6F552C',
        },
        taupe: {
          100: '#F4F3F0',
          200: '#EAE7E2',
          300: '#D4CFC7',
          400: '#A39E96',
          500: '#78736C',
          600: '#58544F',
        },
        cocoa: {
          300: '#B7B3AC',
          400: '#8F8B85',
          500: '#6C6964',
          600: '#4E4C48',
          700: '#34332F',
          800: '#1F1E1C',
          900: '#111111',
        },
        // Fixed palettes that never flip: ink = true black surfaces, ivory = light text on them
        ink: {
          950: '#030303',
          900: '#070707',
          800: '#0F0F0F',
          700: '#1A1A1A',
        },
        ivory: {
          50: '#FBF8F2',
          100: '#F3EDE2',
          200: '#E4DACA',
          300: '#C9BEAC',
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
        soft: '0 14px 40px -18px rgba(17, 17, 17, 0.16)',
        lift: '0 34px 80px -30px rgba(17, 17, 17, 0.28)',
        glow: '0 0 0 6px rgba(201, 169, 110, 0.18)',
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
