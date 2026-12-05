/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        tjba: {
          dark: '#0f2942',
          primary: '#1e3a5f',
          light: '#2b5080',
          gold: '#c59d5f',
          goldHover: '#b0894c',
          bg: '#f8fafc',
        },
      },
    },
  },
  plugins: [],
};
