/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors
        'primary-blue': '#0A3AFF',
        'primary-blue-dark': '#082FC4',
        'deep-navy': '#020B33',
        'sky-blue': '#E5EDFF',
        // Accents
        'gold': '#F9B234',
        'green': '#1BC47D',
        'red': '#FF4B4B',
        // Surface
        'card': '#FFFFFF',
        'gray-light': '#F5F7FA',
        'gray-border': 'rgba(0,0,0,0.08)',
        // Text
        'text-heading': '#0B0B0B',
        'text-body': '#4A4A4A',
        'text-muted': '#A5A5A5',
        'text-inverse': '#FFFFFF',
      },
      fontFamily: {
        'primary': ['Poppins', 'Inter', '-apple-system', 'sans-serif'],
        'secondary': ['Inter', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'h1': ['48px', { lineHeight: '1.2' }],
        'h2': ['36px', { lineHeight: '1.25' }],
        'h3': ['28px', { lineHeight: '1.3' }],
        'h4': ['20px', { lineHeight: '1.35' }],
        'body-large': ['18px', { lineHeight: '1.55' }],
        'body': ['16px', { lineHeight: '1.6' }],
        'small': ['14px', { lineHeight: '1.4' }],
        'tag': ['12px', { lineHeight: '1.3' }],
      },
      borderRadius: {
        'soft': '10px',
        'card': '16px',
        'large': '24px',
        'pill': '999px',
      },
      boxShadow: {
        'soft-card': '0 10px 25px rgba(0,0,0,0.06)',
        'strong-card': '0 18px 40px rgba(0,0,0,0.12)',
        'floating-button': '0 8px 20px rgba(0,0,0,0.16)',
      },
      maxWidth: {
        'container': '1250px',
      },
      spacing: {
        'section-desktop': '96px',
        'section-tablet': '72px',
        'section-mobile': '48px',
      },
    },
  },
  plugins: [],
}

