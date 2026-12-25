/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        mario: {
          sky: '#5c94fc',
          'sky-dark': '#3b73df',
          red: '#e52521',
          'red-dark': '#b71c1c',
          yellow: '#fbd000',
          'yellow-dark': '#d49b00',
          green: '#43b047',
          'green-dark': '#257a29',
          brick: '#c84c0c',
          'brick-dark': '#8a3204',
          ground: '#e09050',
          cream: '#fff9e6',
          night: '#181d38',
        },
      },
      boxShadow: {
        pixel: '4px 4px 0px #111827',
        'pixel-lg': '6px 6px 0px #111827',
        'pixel-sm': '3px 3px 0px #111827',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'coin-bob': {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-4px) scale(1.06)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.24s ease-out',
        float: 'float 4s ease-in-out infinite',
        'coin-bob': 'coin-bob 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
