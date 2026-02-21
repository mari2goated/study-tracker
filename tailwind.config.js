/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        pixel: ["var(--font-pixel)", "monospace"],
        cursive: ["var(--font-cursive)", "cursive"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      colors: {
        pastel: {
          pink: "#ffb5c2",
          mint: "#b8e6d5",
          lavender: "#e2d5f1",
          blue: "#a8d8ea",
          peach: "#ffdab9",
        },
      },
    },
  },
  plugins: [],
};
