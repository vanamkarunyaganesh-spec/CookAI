/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FBF6EC",
        char: "#2B2118",
        saffron: "#E8A33D",
        herb: "#4F6F52",
        tomato: "#C1440E",
        card: "#FFFDF8",
        line: "#E6DCC8",
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Work Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      boxShadow: {
        card: "0 2px 0 #E6DCC8, 0 8px 20px -12px rgba(43,33,24,0.35)",
      },
    },
  },
  plugins: [],
};
