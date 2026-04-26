/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563eb', // blue-600
          light: '#60a5fa',   // blue-400
          dark: '#1d4ed8'     // blue-700
        },
        secondary: {
          DEFAULT: '#0ea5e9', // sky-500
          light: '#38bdf8'    // sky-400
        },
        accent: '#0284c7',    // sky-600
        surface: {
          DEFAULT: '#f8fafc', // slate-50
          light: '#f1f5f9',   // slate-100
          card: '#ffffff'     // white
        },
        bg: {
          DEFAULT: '#e2e8f0', // slate-200
          light: '#cbd5e1'    // slate-300
        },
        text: {
          DEFAULT: '#0f172a', // slate-900
          muted: '#475569'    // slate-600
        },
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444'
      }
    },
  },
  plugins: [],
}
