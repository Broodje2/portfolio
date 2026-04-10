// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",   // covers app, pages, components
    "./app/**/*.{js,ts,jsx,tsx,mdx}",   // fallback if src not used
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#CAF0F8",
        secondary: "#0B0C10",
        tertiary: "#A8E5F1",
        "black-100": "#1E1E1E",
        "black-200": "#000000",
        "white-100": "#CAF0F8",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #137082",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/assets/gelukshuys.png')",
      },
    },
  },
  plugins: [],
};