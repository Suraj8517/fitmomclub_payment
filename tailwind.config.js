/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans Variable", "system-ui", "sans-serif"],
        display: ["Bricolage Grotesque Variable", "system-ui", "sans-serif"],
        accent: ["Instrument Serif", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
