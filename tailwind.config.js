/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Custom dark "luxury hotel" color palette
        ink: "#0b0e14", // main background
        surface: "#141a24", // card background
        surfacehover: "#1c2433", // hover state
        border: "#262f40",
        muted: "#8b93a7", // muted text
        gold: "#c9a15a", // primary accent
        goldlight: "#dab873",
        teal: "#2dd4bf", // secondary accent
      },
      fontFamily: {
        serif: ["'Fraunces'", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
