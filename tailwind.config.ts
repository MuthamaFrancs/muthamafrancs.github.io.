import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /** Warm off-white/cream background */
        surface: {
          DEFAULT: "#F5F1EA",
          card: "#FAF7F2",
          elevated: "#FFFFFF",
          muted: "#EBE5DB",
        },
        /** Warm charcoal ink text */
        ink: {
          DEFAULT: "#2A2520",
          muted: "#68625B",
          subtle: "#918A81",
        },
        /** Terracotta / burnt orange — primary accent used sparingly */
        accent: {
          DEFAULT: "#C1691E",
          muted: "#A55716",
          soft: "#F8F1EA",
          hover: "#B25E18",
        },
        /** Muted sage / olive — secondary accent for grounded feel */
        sage: {
          DEFAULT: "#8A9270",
          muted: "#737A5C",
          soft: "#F2F4EE",
        },
        /** Dusty warm brand steel for badges/subtle UI */
        brand: {
          DEFAULT: "#8A9270",
          muted: "#68625B",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Fraunces", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-serif)", "Fraunces", "Georgia", "serif"],
      },
      letterSpacing: {
        label: "0.22em",
        display: "-0.02em",
      },
      boxShadow: {
        warm: "0 8px 30px rgba(42, 37, 32, 0.05)",
        "warm-md": "0 12px 40px rgba(42, 37, 32, 0.08)",
        "warm-lg": "0 20px 50px rgba(42, 37, 32, 0.10)",
        glass: "0 8px 30px rgba(42, 37, 32, 0.04)",
      },
      backgroundImage: {
        "dot-grid":
          "radial-gradient(circle, rgba(42, 37, 32, 0.08) 1px, transparent 1px)",
      },
      backgroundSize: {
        "dot-grid": "24px 24px",
      },
    },
  },
  plugins: [],
};

export default config;

