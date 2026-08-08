/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cormorant Garamond", "Canela", "ui-serif", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        bone: "#F5F1EB",
        cream: "#FFFEF9",
        ink: "#0B143D",
        gold: "#C8A97E",
        "gold-warm": "#D4A574",
        accent: "var(--gold)",
      },
    },
  },
  plugins: [],
}
