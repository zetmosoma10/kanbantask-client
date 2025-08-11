/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "selector",
  theme: {
    extend: {
      colors: {
        RED: "#EA5555",
        BLACK: "#000112",
        WHITE: "#FFFFFF",
        BG_DARK: "#20212C",
        BG_LIGHT: "#F4F7FD",
        RED_HOVER: "#FF9898",
        DARK_GREY: "#2B2C37",
        LINE_GREY: "#3E3F4E",
        LINE_LIGHT: "#E4EBFA",
        MEDIUM_GREY: "#828FA3",
        MAIN_PURPLE: "#635FC7",
        MAIN_PURPLE_HOVER: "#A8A4FF",
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.5s infinite",
      },
    },
  },
  plugins: [],
};
