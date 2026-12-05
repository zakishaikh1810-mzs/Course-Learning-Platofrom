export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
      colors: { ink: "#1b2333", accent: { DEFAULT: "#1d4ed8", dark: "#1e40af", soft: "#eff4ff" } },
    },
  },
  plugins: [],
};
