/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      colors: {
        primary: '#333333',
        secondary: '#888888',
        background: '#FFFFFF',
        cardBg: '#F9F9F9',
        warning: '#FCD34D',
        danger: '#EF4444',
        delivery: '#22c55e', // Зеленый для доставки
        pickup: '#eab308',   // Желтый для самовывоза
        hall: '#ffffff',     // Белый для зала
        auto: '#3b82f6',     // Синий для авто
      }
    },
  },
  plugins: [],
}