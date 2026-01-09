/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4f46e5', // Indigo 600
        secondary: '#1e293b', // Slate 800
        accent: '#06b6d4', // Cyan 500
      }
    },
  },
  plugins: [],
}
