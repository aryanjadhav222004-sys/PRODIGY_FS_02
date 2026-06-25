/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        sidebar: '#1E293B',
        accent: '#06B6D4',
        success: '#22C55E',
        danger: '#EF4444',
      },
    },
  },
  plugins: [],
}
