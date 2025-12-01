/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{svelte,js,ts}"
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        kvectors: {
          "primary": "#00d9ff",
          "secondary": "#a991f7",
          "accent": "#f471b5",
          "neutral": "#1d283a",
          "base-100": "#0f1419",
          "base-200": "#1a1f2e",
          "base-300": "#252b3b",
          "info": "#00b5ff",
          "success": "#00f7bf",
          "warning": "#ff9500",
          "error": "#ff5757",
        },
      },
      "business",
      "synthwave",
      "cyberpunk",
      "dark",
    ],
    darkTheme: "kvectors",
  },
}
