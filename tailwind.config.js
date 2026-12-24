/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        forest: {
          950: '#091B1B',
          900: '#0D2626',
          800: '#123333',
          700: '#194545',
        },
        mint: {
          DEFAULT: '#5CE1B8',
          hover: '#47CFA5',
          soft: '#D9F9EE',
        },
      },
    },
  },
  plugins: [],
};
