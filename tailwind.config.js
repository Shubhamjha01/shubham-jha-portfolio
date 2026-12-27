/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: '#FAFAFA',
        ink: '#111111',
        slateMuted: '#666666',
        hairline: '#E5E5E5',
        darkBg: '#0C0C0E',
        darkCard: '#141417',
        darkBorder: '#242429',
      },
    },
  },
  plugins: [],
};
