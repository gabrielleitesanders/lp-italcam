/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        italcam: {
          blue: '#2349AC',
          'blue-dark': '#1A3787',
          'blue-light': '#3D63C9',
          green: '#009246',
          red: '#CE2B37',
          cream: '#FAF7F0',
          ink: '#0E1B3D',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(35, 73, 172, 0.18)',
        card: '0 8px 30px -12px rgba(14, 27, 61, 0.15)',
      },
    },
  },
  plugins: [],
};
