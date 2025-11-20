/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode:"class",
  content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        secondary: "#1e293b",
        accent: "#fbbf24",
        background: "#0f172a",
        greenish: "#5e7b63",
        lightbg: "#f7f8f5",
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
