/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'matte-black': '#1a1a1a',
        'charcoal': '#2d2d2d',
        'dark-brown': '#3d2817',
        'gold': '#d4af37',
        'copper': '#b87333',
      },
      fontFamily: {
        'heading': ['Bebas Neue', 'Oswald', 'Montserrat', 'sans-serif'],
        'body': ['Inter', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

