/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./layouts/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fdf6f3",
          100: "#fbe9df",
          200: "#f6cbb4",
          300: "#f0ad89",
          400: "#e47441",
          500: "#d9531e",
          600: "#c24a1b",
          700: "#a03d17",
          800: "#7e3012",
          900: "#66260e"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15,23,42,0.08)"
      }
    }
  },
  plugins: []
};

export default config;

