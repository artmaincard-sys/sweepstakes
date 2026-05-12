/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-deep': '#1C1830',
        'bg-card': '#252240',
        'bg-elevated': '#2D2A4A',
        'bg-input': '#1A1730',
        'primary': '#5B5FEF',
        'primary-light': '#7C7FF5',
        'text-primary': '#FFFFFF',
        'text-muted': '#8B87A5',
        'text-dim': '#554F7A',
        'error': '#FF4444',
        'success': '#22C55E',
        'border-subtle': 'rgba(255,255,255,0.06)',
        'border-active': 'rgba(91,95,239,0.5)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 0 1px rgba(91,95,239,0.5), 0 0 40px rgba(91,95,239,0.2), inset 0 0 20px rgba(91,95,239,0.05)',
        'glow-sm': '0 0 0 1px rgba(91,95,239,0.4), 0 0 20px rgba(91,95,239,0.15)',
      },
    },
  },
  plugins: [],
}
