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
          dark: '#2563EB',
        },
        accent: {
          DEFAULT: '#22D3EE',
          dark: '#06B6D4',
        },
        ink: {
          DEFAULT: '#0F172A',
          dark: '#E5E7EB',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#0B1220',
        },
        muted: {
          DEFAULT: '#64748B',
          dark: '#94A3B8',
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