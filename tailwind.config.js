/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Orbitron', 'Inter', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        cyber: {
          bg: '#05050b',
          surface: '#0b0d1a',
          panel: '#101326',
          border: '#1e2444',
          cyan: '#00f0ff',
          pink: '#ff007f',
          purple: '#9d4edd',
          yellow: '#fcee0a',
          lime: '#39ff14',
          fg: '#e6edf7',
          muted: '#8d99b8',
        },
      },
      boxShadow: {
        'neon-cyan': '0 0 18px rgba(0, 240, 255, 0.28)',
        'neon-pink': '0 0 18px rgba(255, 0, 127, 0.28)',
        'neon-yellow': '0 0 16px rgba(252, 238, 10, 0.24)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.26s ease-out',
        scan: 'scan 8s linear infinite',
      },
    },
  },
  plugins: [],
};
