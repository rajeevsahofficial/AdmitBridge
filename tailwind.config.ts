import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    borderRadius: { none: "0", sm: "2px", DEFAULT: "0", md: "0", lg: "0", xl: "0", "2xl": "0", "3xl": "0", full: "9999px" },
    extend: {
      colors: {
        forest: {
          DEFAULT: "#123F38",
          50: "#EDF3F2",
          100: "#D4E4E1",
          200: "#A8C8C2",
          300: "#7DADA5",
          400: "#519188",
          500: "#2D726A",
          600: "#123F38",
          700: "#0D2E29",
          800: "#081E1A",
          900: "#040F0D",
        },
        paper: {
          DEFAULT: "#F8F7F2",
          warm: "#F2F0E8",
          cool: "#FAFAFA",
        },
        ink: {
          DEFAULT: "#202C2A",
          mute: "#737C78",
          faint: "#A8AFAC",
        },
        gold: "#C9A84C",
        ash: "#E8E6DF",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        tighter: "-0.03em",
        tight: "-0.015em",
        widest: "0.2em",
      },
      boxShadow: {
        "elevation-1": "0 1px 3px rgba(18,63,56,0.06), 0 1px 2px rgba(18,63,56,0.04)",
        "elevation-2": "0 4px 16px rgba(18,63,56,0.08), 0 2px 6px rgba(18,63,56,0.05)",
        "elevation-3": "0 8px 32px rgba(18,63,56,0.10), 0 4px 12px rgba(18,63,56,0.06)",
        "elevation-4": "0 20px 60px rgba(18,63,56,0.12), 0 8px 24px rgba(18,63,56,0.08)",
        "inset-border": "inset 0 0 0 1px rgba(18,63,56,0.15)",
        "inset-border-strong": "inset 0 0 0 1.5px rgba(18,63,56,0.3)",
        "glow": "0 0 40px rgba(18,63,56,0.08)",
        "none": "none",
      },
      backgroundImage: {
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
        "grid-fine": "linear-gradient(rgba(18,63,56,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(18,63,56,0.04) 1px, transparent 1px)",
        "grid-coarse": "linear-gradient(rgba(18,63,56,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(18,63,56,0.06) 1px, transparent 1px)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      backgroundSize: {
        "grid-fine": "32px 32px",
        "grid-coarse": "80px 80px",
      },
      animation: {
        "fade-up": "fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "fade-in": "fadeIn 0.4s ease both",
        "slide-right": "slideRight 0.5s cubic-bezier(0.16, 1, 0.3, 1) both",
        "draw-line": "drawLine 1.2s cubic-bezier(0.16, 1, 0.3, 1) both",
        "counter": "counter 2s ease both",
        "shimmer": "shimmer 2s linear infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideRight: {
          "0%": { opacity: "0", transform: "translateX(-16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        drawLine: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.16, 1, 0.3, 1)",
        "smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      transitionDuration: {
        "250": "250ms",
        "400": "400ms",
      },
    },
  },
  plugins: [],
};
export default config;
