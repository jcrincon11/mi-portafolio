/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        electric: '#00d4ff',
        'electric-dark': '#0099bb',
        surface: '#0d0d0f',
        'surface-1': '#141418',
        'surface-2': '#1c1c22',
        'surface-3': '#242430',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
