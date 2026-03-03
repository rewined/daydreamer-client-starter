/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        earth: {
          50: '#FAF8F5',
          100: '#F2EDE7',
          200: '#E5DCD1',
          300: '#D0C3B3',
          400: '#B8A68E',
          500: '#8B6F4E',
          600: '#7A6145',
          700: '#65503A',
          800: '#504030',
          900: '#3D3126',
        },
        surface: {
          50: '#FAFAF8',
          100: '#F5F4F0',
          200: '#E8E6E1',
          300: '#D4D1CB',
          400: '#B5B1A8',
          500: '#96918A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
