/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'monospace'],
        space: ['Space Grotesk', 'sans-serif'],
        exo: ['Exo 2', 'sans-serif'],
        mono: ['monospace'],
      },
      colors: {
        bg: '#050816',
        cyan: '#00F5FF',
        purple: '#7B2FF7',
        pink: '#FF4D9D',
        blue: '#00D9FF',
        gold: '#FFD700',
        green: '#00FF88',
      },
      animation: {
        blink: 'blink 1.4s ease infinite',
        orbf: 'orbf 14s ease-in-out infinite',
        orbfR: 'orbf 18s ease-in-out infinite reverse',
        orbfS: 'orbf 10s ease-in-out infinite 3s',
        spin: 'spin 1s linear infinite',
        spinR: 'spin 1.6s linear infinite reverse',
        pulse2: 'pulse2 1.2s ease infinite',
        fadeUp: 'fadeUp 0.8s ease both',
        badgep: 'badgep 2.5s ease infinite',
        flk: 'flk 4s ease infinite',
        pfloat: 'pfloat linear infinite',
        cardIn: 'cardIn 0.4s ease both',
        countGlow: 'countGlow 2s ease infinite',
        nextPulse: 'nextPulse 2.5s ease infinite',
        rotateb: 'rotateb 3s linear infinite',
        arrBounce: 'arrBounce 1.2s ease infinite',
        glitchTxt: 'glitchTxt 0.15s ease infinite',
        loadbar: 'loadbar 2s ease forwards',
        statusFlk: 'statusFlk 0.3s ease infinite',
        scrollWheel: 'scrollWheel 1.5s ease infinite',
        fadeIn: 'fadeIn 0.2s ease',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        orbf: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-40px) scale(1.08)' },
        },
        pulse2: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        badgep: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,245,255,0.15), inset 0 0 15px rgba(0,245,255,0.04)' },
          '50%': { boxShadow: '0 0 50px rgba(0,245,255,0.4), inset 0 0 25px rgba(0,245,255,0.08)' },
        },
        flk: {
          '0%, 100%': { opacity: '0.45' },
          '49%': { opacity: '0.45' },
          '50%': { opacity: '0.85' },
          '51%': { opacity: '0.45' },
        },
        pfloat: {
          '0%': { transform: 'translateY(100vh) scale(0)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '0.5' },
          '100%': { transform: 'translateY(-10vh) scale(1)', opacity: '0' },
        },
        cardIn: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        countGlow: {
          '0%, 100%': { filter: 'drop-shadow(0 0 20px rgba(255,77,157,0.3))' },
          '50%': { filter: 'drop-shadow(0 0 50px rgba(255,77,157,0.7))' },
        },
        nextPulse: {
          '0%, 100%': { boxShadow: '0 0 40px rgba(0,245,255,0.3), inset 0 0 30px rgba(0,245,255,0.04)' },
          '50%': { boxShadow: '0 0 80px rgba(0,245,255,0.6), inset 0 0 40px rgba(0,245,255,0.08)' },
        },
        rotateb: {
          to: { transform: 'rotate(360deg)' },
        },
        arrBounce: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(6px)' },
        },
        glitchTxt: {
          '0%': { textShadow: '2px 0 #FF4D9D, -2px 0 #7B2FF7', transform: 'skewX(0deg)' },
          '25%': { textShadow: '-2px 0 #FF4D9D, 2px 0 #7B2FF7', transform: 'skewX(2deg)' },
          '50%': { textShadow: '2px 2px #00F5FF, -2px -2px #FF4D9D', transform: 'skewX(-1deg)' },
          '75%': { textShadow: '-3px 0 #7B2FF7, 3px 0 #00F5FF', transform: 'skewX(0deg)' },
          '100%': { textShadow: '2px 0 #FF4D9D, -2px 0 #7B2FF7', transform: 'skewX(1deg)' },
        },
        loadbar: {
          from: { width: '0%' },
          to: { width: '100%' },
        },
        statusFlk: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.9' },
        },
        scrollWheel: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(8px)', opacity: '0.3' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
