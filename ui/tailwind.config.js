/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          50: "#f5f8f6",
          100: "#e7f0eb",
          200: "#cfe1d8",
          300: "#a9cbb9",
          400: "#73a991",
          500: "#347b61",
          600: "#28634e",
          700: "#204f40",
          800: "#193e34",
          900: "#122f28",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}

