export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        mindx: {
          red: '#E53935',
          'red-dark': '#C62828',
          orange: '#FF8A00',
          'orange-light': '#FFF3E0',
          dark: '#171717',
          gray: '#F5F5F5',
        },
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(23, 23, 23, 0.08)',
        card: '0 6px 24px -6px rgba(23, 23, 23, 0.06)',
      },
    },
  },
  plugins: [],
};
