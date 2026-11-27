import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'var(--font-inter)',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      colors: {
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        ink: {
          primary: '#111827',
          secondary: '#6b7280',
          muted: '#9ca3af',
        },
        surface: {
          white: '#ffffff',
          subtle: '#f9fafb',
          muted: '#f3f4f6',
          border: '#e5e7eb',
        },
      },
      borderRadius: {
        card: '16px',
        window: '20px',
        hero: '24px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(17, 24, 39, 0.04), 0 8px 24px -4px rgba(17, 24, 39, 0.06)',
        window: '0 2px 6px rgba(17, 24, 39, 0.04), 0 24px 60px -12px rgba(17, 24, 39, 0.12), 0 0 0 1px rgba(229, 231, 235, 0.9)',
        button: '0 1px 2px rgba(29, 78, 216, 0.2), 0 4px 12px rgba(37, 99, 235, 0.25)',
      },
    },
  },
  plugins: [],
};

export default config;
