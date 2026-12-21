/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: '#07080A', card: '#101318', line: 'rgba(255,255,255,0.08)', snow: '#F5F7FA', royal: '#2563EB', steel: '#CBD5E1' },
      fontFamily: { display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'], body: ['Inter', 'system-ui', 'sans-serif'] },
      boxShadow: { soft: '0 10px 40px -12px rgba(0,0,0,0.6)', glow: '0 0 0 1px rgba(37,99,235,0.5), 0 20px 60px -20px rgba(37,99,235,0.55)' },
    },
  },
  plugins: [],
}
