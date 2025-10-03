/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}", "./src/**/*.html", "./src/**/*.ts"],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF',
        gray: {
          200: '#E9EAEB',
          300: '#D5D7DA',
          500: '#717680',
          600: '#535862',
          700: '#414651',
          900: '#181D27',
        },
        success: {
          50: '#ECFDF3',
          700: '#027A48',
        },
        primary: {
          DEFAULT: '#1A70B7',
          light: '#01A2D5',
          hover: '#0F5289',
        },
        border: {
          DEFAULT: '#E9EAEB',
          input: '#D5D7DA',
        },
        bg: {
          sidebar: '#FFFFFF',
          main: '#FFFFFF',
          header: '#F0F5F8',
          avatar: '#D1E2F1',
        },
        text: {
          primary: '#343434',
          secondary: '#6B6B71',
          muted: '#7B808C',
          action: '#01A2D5',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'Roboto', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
