/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#060B2D",
        nebula: "#0369A1",
        skyrealm: "#38BDF8",
        cloud: "#BAE6FD",
        ember: "#F97316",
        danger: "#EF4444",
        starlight: "#F8FAFC",
        ink: "#0F172A",
      },
      fontFamily: {
        display: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        glow: "0 18px 42px rgba(14, 165, 233, 0.24)",
        violet: "0 18px 42px rgba(3, 105, 161, 0.2)",
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 5s linear infinite",
        stars: "stars 80s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        stars: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-420px, 220px, 0)" },
        },
      },
    },
  },
  plugins: [],
};
