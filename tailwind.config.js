/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gb-green': '#0f380f',
        'gb-dark': '#0a0a0a',
        'cathode': '#f7ae3d',
        'brick': '#a84848',
        'grass': '#4a7c3b',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'mono': ['JetBrains Mono', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [],
}
