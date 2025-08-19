/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // 👈 enable dark mode via a class on <html> or <body>
  content: [
    "./app/**/*.{js,jsx,ts,tsx,mdx}",      // App Router (Next 13+)
    "./pages/**/*.{js,jsx,ts,tsx}",        // Pages Router (if any)
    "./components/**/*.{js,jsx,ts,tsx}",   // Components
  ],
  theme: {
    extend: {
      colors: {
        jellyBeanBlue: "#507687",
        sunset: "#ee8e46",
        lightColor: "#666666",
      },
    },
  },
  plugins: [],
};