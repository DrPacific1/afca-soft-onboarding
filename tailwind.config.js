/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        afca: {
          navy:    '#003057',
          blue:    '#0066CC',
          gold:    '#E8A100',
          light:   '#F0F4F8',
          muted:   '#6B7A8D',
          border:  '#D1D9E0',
          success: '#0A8A4B',
          error:   '#C0392B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card:  '0 2px 12px 0 rgba(0, 48, 87, 0.10)',
        modal: '0 8px 40px 0 rgba(0, 48, 87, 0.18)',
      },
    },
  },
  plugins: [],
}

