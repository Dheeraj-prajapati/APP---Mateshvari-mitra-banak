/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bank-primary': '#1e40af',
        'bank-secondary': '#3b82f6',
        'bank-accent': '#f59e0b',
        'bank-success': '#10b981',
        'bank-danger': '#ef4444',
        'bank-bg': '#f8fafc',
        'bank-card': '#ffffff',
      },
      fontFamily: {
        hindi: ['Noto Sans Devanagari', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
