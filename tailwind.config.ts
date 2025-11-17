import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Colores de marca Wintronic - basados en el logo
        primary: {
          50: '#e8f4fb',
          100: '#c4e3f8',
          200: '#a8d5ea',
          300: '#7eb6d9',
          400: '#5fa8d3',
          500: '#4a8cc0',
          600: '#3b6ea5',
          700: '#2d5489',
          800: '#1e3a6d',
          900: '#162b52',
        },
        secondary: {
          50: '#f3e8ff',
          100: '#e9d5ff',
          200: '#d8b4fe',
          300: '#c084fc',
          400: '#a855f7',
          500: '#9333ea',
          600: '#7b3fa5',
          700: '#6b2c91',
          800: '#5b1e7d',
          900: '#4a1565',
        },
        accent: {
          light: '#c4e3f8',
          medium: '#a8d5ea',
          cyan: '#5fa8d3',
          blue: '#3b6ea5',
          purple: '#7b3fa5',
          dark: '#1e3a6d',
        },
        tech: {
          blue: '#2d5489',
          purple: '#6b2c91',
          cyan: '#7eb6d9',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
