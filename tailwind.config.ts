import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./app/components/**/*.{js,ts,jsx,tsx}",
    "./app/(site)/components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
          950: "#431407",
        },
        accent: {
          500: "#6366f1", // Indigo
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        display: ["var(--font-outfit)", "Outfit", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        // Carousel steps
        "slide-in-right": "slideInRight 0.5s ease-out both",
        "slide-in-left": "slideInLeft 0.5s ease-out both",
        // Hero entrance
        "reveal-up": "revealUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both",
        "blur-in": "blurIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        "pop-in": "popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        "portrait-in": "portraitIn 1.1s cubic-bezier(0.22, 1, 0.36, 1) both",
        // Hero ambient loops
        "spin-slow": "spin 12s linear infinite",
        float: "float 6s ease-in-out infinite",
        drift: "drift 16s ease-in-out infinite alternate",
        shine: "shine 0.9s ease-out",
        // Navbar
        "nav-in": "navIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "icon-swap": "iconSwap 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(2rem)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-2rem)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        revealUp: {
          "0%": { transform: "translateY(110%)" },
          "100%": { transform: "translateY(0)" },
        },
        blurIn: {
          "0%": {
            opacity: "0",
            filter: "blur(10px)",
            transform: "translateY(12px)",
          },
          "100%": { opacity: "1", filter: "none", transform: "none" },
        },
        popIn: {
          "0%": { opacity: "0", transform: "scale(0.5)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        portraitIn: {
          "0%": {
            opacity: "0",
            filter: "blur(12px)",
            transform: "scale(0.85) rotate(-6deg)",
          },
          "100%": { opacity: "1", filter: "none", transform: "none" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        drift: {
          "0%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(24px, -18px) scale(1.08)" },
          "100%": { transform: "translate(-16px, 12px) scale(0.95)" },
        },
        shine: {
          "0%": { transform: "translateX(-150%) skewX(-12deg)" },
          "100%": { transform: "translateX(350%) skewX(-12deg)" },
        },
        navIn: {
          "0%": {
            opacity: "0",
            transform: "translateY(-24px) scale(0.98)",
            filter: "blur(6px)",
          },
          "100%": { opacity: "1", transform: "none", filter: "none" },
        },
        iconSwap: {
          "0%": { opacity: "0", transform: "rotate(-90deg) scale(0.4)" },
          "100%": { opacity: "1", transform: "rotate(0) scale(1)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("@tailwindcss/forms")],
};
export default config;
