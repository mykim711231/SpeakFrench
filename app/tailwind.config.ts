export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0369A1',
          50: '#ebf3f7',
          100: '#d7e7f0',
          200: '#aecfe1',
          700: '#024a71',
        },
        paper: '#f8fafc',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        target: ['var(--font-target)'],
      },
    },
  },
  plugins: [],
};
