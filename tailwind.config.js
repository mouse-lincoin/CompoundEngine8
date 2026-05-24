/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#064E3B',
          deep: '#064E3B',
          light: '#0D7A5F',
        },
        navy: {
          DEFAULT: '#1E3A5F',
          rich: '#1E3A5F',
          dark: '#0F1F33',
        },
        slate: {
          DEFAULT: '#64748B',
          gray: '#64748B',
          light: '#94A3B8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  },
}
