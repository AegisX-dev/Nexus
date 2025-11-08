import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#121212',
          800: '#1E1E1E',
          700: '#2A2A2A',
        },
        accent: {
          500: '#00F0A0',
          600: '#00D080',
        },
        light: {
          100: '#E0E0E0',
          200: '#B0B0B0',
        },
      },
    },
  },
  plugins: [],
};

export default config;
