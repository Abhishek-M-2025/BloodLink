/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        crimson: {
          DEFAULT: '#A30F27',
          deep: '#7E0B1D',
          dark: '#580613',
          light: '#C51F36',
          soft: '#FCE8EC',
        },
        navy: {
          DEFAULT: '#14243A',
          deep: '#0D192A',
          light: '#1E3350',
          muted: '#495C73',
        },
        accent: {
          DEFAULT: '#C51F36',
          soft: '#FCE8EC',
        },
        rosewash: '#FCE8EC',
        iceblue: {
          DEFAULT: '#EAF4FF',
          soft: '#F3F8FF',
          border: '#CFE5FF',
          accent: '#1D5E9C',
        },
        cream: '#F8F5F3',
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#EEF1F4',
          subtle: '#F8F5F3',
          rose: '#FCE8EC',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 4px 16px rgba(20, 36, 58, 0.06), 0 1px 3px rgba(20, 36, 58, 0.04)',
        elevated: '0 18px 46px -14px rgba(20, 36, 58, 0.18), 0 6px 16px -6px rgba(20, 36, 58, 0.08)',
        crimson: '0 12px 30px -8px rgba(163, 15, 39, 0.42)',
        glow: '0 0 0 1px rgba(255,255,255,0.08), 0 24px 60px -20px rgba(0,0,0,0.45)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        pulseRing: {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.08)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.06)' },
          '70%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'pulse-ring': 'pulseRing 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        'float-slow': 'floatSlow 5.5s ease-in-out infinite',
        heartbeat: 'heartbeat 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
