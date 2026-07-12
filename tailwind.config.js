/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Georgia", "serif"],
      },
      colors: {
        background: "#0B0B0F",
        foreground: "#f4f4f5",
        primary: {
          DEFAULT: "#D4AF37",
          foreground: "#0B0B0F",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};