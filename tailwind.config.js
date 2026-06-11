/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: '#0a0a0f', 2: '#111118', 3: '#1a1a26' },
        glass: 'rgba(255,255,255,0.04)',
        accent: { DEFAULT: '#e50914', hover: '#c8070f', light: '#ff6b6b' },
        gold: '#f5c518',
        card: '#13131e',
      },
      fontFamily: { sans: ['Inter', 'sans-serif'] },
      backdropBlur: { glass: '20px' },
    },
  },
  plugins: [],
}
