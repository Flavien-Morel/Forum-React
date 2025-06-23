/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.jsx",
  ],
  theme: {
    extend: {
      fontFamily: {
        semibold: ['Pixelify SemiBold'],
        regular: ['Pixelify Regular'],
        bold: ['Pixelify Bold'],
        medium: ['Pixelify Medium'],
      },
    },
    plugins: [],
  }
}
