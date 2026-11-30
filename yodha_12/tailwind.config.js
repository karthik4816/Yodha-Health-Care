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
        midnight: {
          950: '#030A14',
          900: '#071426',
          850: '#091A30',
          800: '#0B1F38',
          700: '#112C4E',
          600: '#173D6B',
        },
        navy: {
          DEFAULT: '#0B1F38',
          surface: '#0E2442',
          card: '#122B4D',
          hover: '#183863',
          border: '#1E4575',
        },
        royal: {
          50: '#EDF5FF',
          100: '#D5E7FF',
          400: '#3D8CFF',
          500: '#126BFF',
          600: '#0953CC',
          700: '#063E99',
        },
        cyan: {
          glow: '#21C8E8',
          accent: '#00E5FF',
          subtle: '#E0F9FF',
        },
        gold: {
          champagne: '#D6B36A',
          light: '#F5E7C8',
          dark: '#B08E45',
        },
        ice: {
          DEFAULT: '#F5F8FF',
          muted: '#E3ECF8',
        },
        vital: {
          pink: '#FF2A6D',
          rose: '#E91E63',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -5px rgba(33, 200, 232, 0.35)',
        'glow-blue': '0 0 30px -5px rgba(18, 107, 255, 0.45)',
        'glow-gold': '0 0 20px -5px rgba(214, 179, 106, 0.4)',
        'glass': '0 8px 32px 0 rgba(7, 20, 38, 0.37)',
        'card-lux': '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(circle at 50% 20%, rgba(18, 107, 255, 0.18) 0%, rgba(33, 200, 232, 0.08) 35%, transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
