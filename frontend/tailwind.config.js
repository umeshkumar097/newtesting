/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        manrope: ["Manrope", "sans-serif"],
        inter: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        brand: {
          primary: "#1E293B",
          accent: "#2563EB",
          hover: "#1E40AF",
        },
        surface: {
          primary: "#FDFDFD",
          secondary: "#F1F5F9",
          card: "#FFFFFF",
          dark: "#0F172A",
        },
        status: {
          available: "#22C55E",
          "available-bg": "#DCFCE7",
          "available-text": "#166534",
          booked: "#EAB308",
          "booked-bg": "#FEF9C3",
          "booked-text": "#854D0E",
          sold: "#EF4444",
          "sold-bg": "#FEE2E2",
          "sold-text": "#991B1B",
        },
      },
    },
  },
  plugins: [],
};
