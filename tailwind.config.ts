import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#eef6f0",
          100: "#d7e9dc",
          200: "#b4d3be",
          300: "#86b292",
          400: "#5f9270",
          500: "#447955",
          600: "#326042",
          700: "#285138",
          800: "#1f4d34",
          900: "#173c29",
          950: "#0c2518"
        },
        sage: {
          50: "#f5f8f4",
          100: "#e8eee6",
          200: "#d3ddd0",
          300: "#b5c5af",
          400: "#98ad90",
          500: "#7c9573",
          600: "#637a5d",
          700: "#4f614a",
          800: "#41503d",
          900: "#374334"
        },
        stonewarm: {
          50: "#fcf8f3",
          100: "#f6eee2",
          200: "#ecd9c2",
          300: "#dfbf9a",
          400: "#cf9f72",
          500: "#be8150",
          600: "#9f6840",
          700: "#7e5336",
          800: "#654430",
          900: "#52382a"
        }
      },
      fontFamily: {
        heading: ["Manrope", "sans-serif"],
        body: ["Source Sans 3", "sans-serif"]
      },
      boxShadow: {
        elevated: "0 20px 45px -18px rgba(17, 57, 36, 0.35)"
      },
      backgroundImage: {
        "organic-glow":
          "radial-gradient(circle at 85% 5%, rgba(134, 178, 146, 0.22), transparent 44%)"
      }
    }
  },
  plugins: []
} satisfies Config;
