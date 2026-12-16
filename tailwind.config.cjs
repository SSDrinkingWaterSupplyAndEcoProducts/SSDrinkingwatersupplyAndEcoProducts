/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#111111',
          elevated: '#1C1C1C',
          panel: '#161616',
          border: 'rgba(255, 255, 255, 0.12)',
        },
        silver: {
          light: '#DBDBDB',
          surface: '#EAEAEA',
          paper: '#F5F5F5',
          line: '#C4C4C4',
        },
        cobalt: {
          DEFAULT: '#035BFE',
          hover: '#0249CC',
          soft: '#5C95FF',
          tint: 'rgba(3, 91, 254, 0.14)',
        },
        ink: {
          light: '#F5F5F5',
          mutedLight: '#B0B0B0',
          dark: '#111111',
          secondaryDark: '#3A3A3A',
          mutedDark: '#5A5A5A',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Archivo"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', '"Archivo"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        none: '0px',
        xs: '2px',
        sm: '2px',
        DEFAULT: '2px',
        md: '4px',
      },
      maxWidth: {
        editorial: '1320px',
      },
    },
  },
  plugins: [],
};
