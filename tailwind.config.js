/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        coffee: {
          dark: "#0d0705",    // Deep Espresso (Background)
          gold: "#c0945d",    // Luxury Gold (Accent)
          cream: "#d1c7bd",   // Text Color
          light: "#FAF3E0",   // Heading Highlight
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', "serif"],
        sans: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};