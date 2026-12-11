/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dmc: {
          primary: '#4B7F3A',
          secondary: '#38662D',
          deep: '#1B3E20',
          forest: '#102619',
          surface: '#F2F8EF',
          tint: '#C9DFBC',
          gold: '#D97706',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter-next)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter-next)', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
