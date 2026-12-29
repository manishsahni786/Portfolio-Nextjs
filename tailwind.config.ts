import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'brand-gradient': 'linear-gradient(135deg, #3b82f6 0%, #6366f1 48%, #22d3ee 100%)',
        'hero-glow': 'radial-gradient(ellipse 70% 60% at 65% 35%, rgba(59,130,246,0.16), rgba(139,92,246,0.08) 48%, transparent 78%)',
      },
      colors: {
        primary: "#3b82f6",
        "primary-dark": "#2563eb",
        accent: "#22d3ee",
        "accent-violet": "#8b5cf6",
        surface: "#050814",
        "surface-2": "#0a1024",
        "surface-3": "#111a36",
        border: "rgba(148, 163, 184, 0.12)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      boxShadow: {
        glow: "0 0 24px rgba(59, 130, 246, 0.32), 0 0 48px rgba(139, 92, 246, 0.10)",
        "glow-lg": "0 0 36px rgba(59, 130, 246, 0.42), 0 0 72px rgba(34, 211, 238, 0.16)",
        card: "0 12px 40px rgba(2, 6, 23, 0.45)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 7s ease-in-out infinite",
        "spin-slow": "spin 32s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
