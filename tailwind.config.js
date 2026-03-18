/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
      },
      // --- Current Color Combination (Rollback) ---
      // colors: {
      //   background: '#FDFBF7', // Linen/Warm white
      //   foreground: '#232322', // Soft black/charcoal
      //   muted: '#F0EFEA', // Light greige
      //   'muted-foreground': '#7A7975', // Greige text
      //   border: '#E2E0D9', // Greige borders
      // },
      // --------------------------------------------
      colors: {
        background: '#F2F2F2',
        foreground: '#961B2B',
        muted: '#F0EFEA',
        'muted-foreground': '#7A7975',
        border: '#E2E0D9',
      }
    },
  },
  plugins: [],
}
