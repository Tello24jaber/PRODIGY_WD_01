import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3B82F6',
          dark: '#60A5FA',
          hover: '#2563EB',
        },
        accent: {
          DEFAULT: '#22D3EE',
          dark: '#67E8F9',
        },
        ink: {
          DEFAULT: '#0F172A',
          dark: '#F1F5F9',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#0A1628',
          card: '#F8FAFC',
          'card-dark': '#152238',
        },
        muted: {
          DEFAULT: '#64748B',
          dark: '#94A3B8',
        },
        border: {
          DEFAULT: '#E2E8F0',
          dark: '#1E3A5F',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'sans-serif'],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem',
          lg: '4rem',
        },
      },
    },
  },
  plugins: [],
};

export default config;