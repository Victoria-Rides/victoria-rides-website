/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        victoria: {
          forest: '#006B23',
          emerald: '#019934',
          electric: '#33CC33',
          container: '#05872F',
          mint: '#8CFA92',
          mintDim: '#70DD79',
          pine: '#002106',
          surface: '#FBF9F8',
          surfaceLow: '#F5F3F3',
          ink: '#1B1C1C',
          muted: '#3F4A3D',
          outline: '#BECAB9',
          amber: '#F59E0B',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'emerald-glow': '0 20px 50px -12px rgba(1, 153, 52, 0.25)',
        'soft-card': '0 10px 35px -10px rgba(2, 6, 23, 0.08)',
      },
    },
  },
  plugins: [],
};
