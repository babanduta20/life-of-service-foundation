module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Trust-building forest green
        primary: {
          50: "#E8F5E8", // green-50
          100: "#C8E6C9", // green-100
          200: "#A5D6A7", // green-200
          300: "#81C784", // green-300
          400: "#66BB6A", // green-400
          500: "#4CAF50", // green-500
          600: "#43A047", // green-600
          700: "#388E3C", // green-700
          800: "#2E7D32", // green-800
          900: "#1B5E20", // green-900
          DEFAULT: "#2E7D32", // green-800
        },
        // Secondary Colors - Growth green for progress
        secondary: {
          50: "#F1F8E9", // light-green-50
          100: "#DCEDC8", // light-green-100
          200: "#C5E1A5", // light-green-200
          300: "#AED581", // light-green-300
          400: "#9CCC65", // light-green-400
          500: "#8BC34A", // light-green-500
          600: "#7CB342", // light-green-600
          700: "#689F38", // light-green-700
          800: "#558B2F", // light-green-800
          900: "#33691E", // light-green-900
          DEFAULT: "#558B2F", // light-green-800
        },
        // Accent Colors - Warm amber for urgent CTAs
        accent: {
          50: "#FFF8E1", // amber-50
          100: "#FFECB3", // amber-100
          200: "#FFE082", // amber-200
          300: "#FFD54F", // amber-300
          400: "#FFCA28", // amber-400
          500: "#FFC107", // amber-500
          600: "#FFB300", // amber-600
          700: "#FFA000", // amber-700
          800: "#FF8F00", // amber-800
          900: "#FF6F00", // amber-900
          DEFAULT: "#F57F17", // amber-700
        },
        // Background and Surface
        background: "#FAFAFA", // gray-50
        surface: "#FFFFFF", // white
        // Text Colors
        text: {
          primary: "#212121", // gray-800
          secondary: "#757575", // gray-600
        },
        // Status Colors
        success: "#4CAF50", // green-500
        warning: "#FF9800", // orange-500
        error: "#F44336", // red-500
        // Border Colors
        border: {
          DEFAULT: "#E0E0E0", // gray-300
          accent: "#2E7D32", // green-800
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        'source-sans': ['Source Sans Pro', 'sans-serif'],
        crimson: ['Crimson Text', 'serif'],
        sans: ['Source Sans Pro', 'sans-serif'],
        serif: ['Crimson Text', 'serif'],
      },
      fontSize: {
        'impact-sm': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
        'impact-md': ['3.5rem', { lineHeight: '1.1', fontWeight: '700' }],
        'impact-lg': ['4.5rem', { lineHeight: '1.1', fontWeight: '700' }],
      },
      boxShadow: {
        minimal: '0 2px 8px rgba(0, 0, 0, 0.1)',
        elevated: '0 4px 16px rgba(0, 0, 0, 0.15)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 400ms ease-out forwards',
        'fade-in': 'fadeIn 300ms ease-out forwards',
        'counter-up': 'counterUp 2s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(8px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        counterUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.text-shadow-sm': {
          textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
        },
        '.transition-fast': {
          transition: 'all 200ms ease-out',
        },
        '.transition-normal': {
          transition: 'all 300ms ease-out',
        },
        '.transition-slow': {
          transition: 'all 400ms ease-out',
        },
        '.scrollbar-thin': {
          scrollbarWidth: 'thin',
          scrollbarColor: '#2E7D32 #FAFAFA',
        },
        '.scrollbar-thin::-webkit-scrollbar': {
          width: '8px',
        },
        '.scrollbar-thin::-webkit-scrollbar-track': {
          background: '#FAFAFA',
        },
        '.scrollbar-thin::-webkit-scrollbar-thumb': {
          backgroundColor: '#2E7D32',
          borderRadius: '4px',
        },
        '.scrollbar-thin::-webkit-scrollbar-thumb:hover': {
          backgroundColor: '#388E3C',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}