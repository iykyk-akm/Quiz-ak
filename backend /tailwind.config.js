/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./frontend/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        'quiz-purple': '#6a11cb',
        'quiz-blue': '#2575fc',
      }
    },
  },
  plugins: [],
}