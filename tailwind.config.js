/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.5rem",
        md: "2rem",
        lg: "2.5rem",
      },
    },
    extend: {
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Roboto", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#eefaf9",
          100: "#d7f3f1",
          200: "#b3e6e1",
          300: "#7fd2ca",
          400: "#4bbeb4",
          500: "#2aa39a",
          600: "#1d827b",
          700: "#176660",
          800: "#134f4b",
          900: "#0f3b38",
        },
        sand: {
          50: "#fcfbf8",
          100: "#f7f2e7",
          200: "#efe5d0",
          300: "#e5d4b0",
          400: "#d8be86",
          500: "#c8a262",
          600: "#b4874a",
          700: "#926b3c",
          800: "#735332",
          900: "#5c422a",
        },
      },
      boxShadow: {
        soft: "0 24px 60px -40px rgba(15, 23, 42, 0.65)",
        lift: "0 18px 45px -30px rgba(15, 23, 42, 0.75)",
      },
    },
  },
  plugins: [],
}
