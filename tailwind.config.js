/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        rca: {
          enhancement: '#FEF08A',
          minor: '#FACC15',
          medium: '#FB923C',
          major: '#EF4444',
          flaky: '#A855F7',
          badFix: '#22C55E',
          design: '#06B6D4',
          missedTest: '#C084FC',
          missedReq: '#F472B6',
          security: '#DC2626',
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'scale-in': 'scaleIn 0.3s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
