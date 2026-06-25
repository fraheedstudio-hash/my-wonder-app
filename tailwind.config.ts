import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Wonder Brand Colors
        brand: {
          bg:       '#0E1215',
          surface:  '#141A1E',
          card:     '#1C2428',
          card2:    '#222C32',
          border:   'rgba(43,168,200,0.10)',
          border2:  'rgba(43,168,200,0.20)',
          border3:  'rgba(43,168,200,0.35)',
          // Teal — primary
          teal:     '#2BA8C8',
          'teal-l': '#5DC8E0',
          'teal-d': '#1A7A94',
          'teal-bg':'rgba(43,168,200,0.10)',
          // Orange — CTA & premium
          orange:   '#E8943A',
          'orange-l':'#F5B06A',
          'orange-bg':'rgba(232,148,58,0.12)',
          // Text
          text:     '#EFF7FA',
          muted:    '#7FA8B8',
          dim:      '#2A3C44',
          // Status
          green:    '#1D9E75',
          red:      '#D85A30',
        },
      },
      fontFamily: {
        fatimah: ['FatimahArabic', 'Segoe UI', 'Tahoma', 'Arial', 'sans-serif'],
        sans: ['FatimahArabic', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'wonder': '14px',
      },
      animation: {
        'fade-in':    'fadeIn 0.3s ease-out',
        'slide-up':   'slideUp 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s infinite',
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp:   { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseSoft: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.6' } },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}

export default config
