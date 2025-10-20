/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: false, // disable Tailwind dark mode completely
  theme: {
    extend: {
      colors: {
        customPurple: '#662CAA',
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes: ['light'], // only use light theme
    darkTheme: false,   // prevent dark theme switching
  },
};
