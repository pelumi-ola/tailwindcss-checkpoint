/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#f9f9f9",
        surface: "#ffffff",
        dark: "#1b1b1f",

        "text-primary": "#1e1e1e",
        "text-secondary": "#5f6368",
        "text-light": "#f5f5f5",

        accent: "#6c63ff",
        "accent-light": "#8f88ff",
        "accent-dark": "#4b45cc",

        highlight: "#ffb84d",
        success: "#00bfa6",
        error: "#ff5c5c",
      },
      backgroundImage: {
        "gradient-accent": "linear-gradient(135deg, #6c63ff 0%, #8f88ff 100%)",
        "gradient-hero": "linear-gradient(135deg, #6c63ff 0%, #00bfa6 100%)",
        "gradient-dark": "linear-gradient(135deg, #1b1b1f 0%, #2c2c33 100%)",
        "gradient-light": "linear-gradient(135deg, #ff5c5c 40%, #ffb84d 60%)",
      },
      boxShadow: {
        soft: "0 4px 20px rgba(0, 0, 0, 0.05)",
        medium: "0 8px 30px rgba(0, 0, 0, 0.1)",
      },
      borderRadius: {
        card: "1rem",
      },
    },
  },
  plugins: [],
};
