/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B5FFF',
          hover: '#0952DC',
          light: '#E6F0FF',
          glow: 'rgba(11, 95, 255, 0.15)',
        },
        navy: {
          DEFAULT: '#0A1F6B',
          dark: '#061342',
          light: '#142E8C',
        },
        sky: {
          accent: '#00B2FF',
          light: '#E0F5FF',
        },
        ink: {
          DEFAULT: '#0F172A',
          secondary: '#334155',
        },
        muted: {
          DEFAULT: '#64748B',
          light: '#94A3B8',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          soft: '#F3F8FF',
          card: '#FFFFFF',
        },
        border: {
          soft: '#E2E8F0',
          focus: '#BFDBFE',
        },
        success: {
          DEFAULT: '#16A34A',
          light: '#DCFCE7',
        },
        star: '#F59E0B',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft-sm': '0 1px 3px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.02)',
        'soft-md': '0 4px 16px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.03)',
        'soft-lg': '0 12px 32px -4px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.03)',
        'soft-xl': '0 20px 48px -6px rgba(15, 23, 42, 0.1), 0 8px 24px -4px rgba(15, 23, 42, 0.04)',
        'glow-primary': '0 0 35px -5px rgba(11, 95, 255, 0.28)',
        'glow-sky': '0 0 30px -5px rgba(0, 178, 255, 0.25)',
      },
      borderRadius: {
        'xl': '0.875rem',
        '2xl': '1.125rem',
        '3xl': '1.5rem',
      },
      transitionTimingFunction: {
        'snappy': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      transitionDuration: {
        '180': '180ms',
        '220': '220ms',
      },
    },
  },
  plugins: [],
};
