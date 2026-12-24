/** @type {import('tailwindcss').Config} */
import daisyui from "daisyui";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  // The site is always dark; never follow the visitor's OS setting.
  darkMode: "class",
  theme: {
    extend: {
      colors: { brand: "#FFED00", ink: "#0a0a0a" },
      fontFamily: { sans: ["Outfit", "sans-serif"] },
    },
  },
  plugins: [daisyui],
  daisyui: { themes: ["dark"] },
};
