/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './projects/**/*.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#070B14',
          900: '#0B1120',
          850: '#111827',
          800: '#172033',
          700: '#243047',
        },
        warm: {
          50: '#FAF9F6',
          100: '#F3F1EC',
          200: '#E5E1D8',
          300: '#D4CEC1',
        },
        gold: {
          300: '#DFC592',
          400: '#C9A96E',
          500: '#B08A47',
          600: '#8F6D32',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
