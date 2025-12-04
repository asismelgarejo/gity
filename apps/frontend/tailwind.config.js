/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
        'goty-gold': '#d4af37',
        'goty-dark': '#0f0f1e',
        'goty-card': '#1a1a2e',
        'goty-accent': '#ff6b6b',
      },
    },
  },
  plugins: [],
}