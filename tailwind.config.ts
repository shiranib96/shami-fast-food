import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        salmon: {
          DEFAULT: "#F77F6E",
          light: "#FFA191",
          deep: "#E85D4E",
          soft: "#FFE3DC",
        },
        oatmeal: {
          DEFAULT: "#FBF6EC",
          cream: "#FFFDF8",
          deep: "#F0E7D6",
        },
        sky: {
          DEFAULT: "#9FD3E8",
          light: "#C9E9F4",
          deep: "#6FB9D6",
        },
        ink: {
          DEFAULT: "#241F1C",
          soft: "#4A413B",
        },
      },
      fontFamily: {
        display: ["var(--font-fredoka)", "system-ui", "sans-serif"],
        body: ["var(--font-nunito)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      fontWeight: {
        "400": "400",
        "500": "500",
        "600": "600",
        "700": "700",
        "800": "800",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        playful: "0 18px 40px -12px rgba(232, 93, 78, 0.35)",
        soft: "0 12px 30px -10px rgba(36, 31, 28, 0.18)",
        lift: "0 24px 50px -16px rgba(36, 31, 28, 0.28)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-4deg)" },
          "50%": { transform: "rotate(4deg)" },
        },
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "0%": { transform: "translateX(-160%) skewX(-12deg)" },
          "60%, 100%": { transform: "translateX(220%) skewX(-12deg)" },
        },
        driftA: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(40px, -30px) scale(1.08)" },
          "66%": { transform: "translate(-30px, 20px) scale(0.96)" },
        },
        driftB: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(-44px, 26px) scale(1.06)" },
          "66%": { transform: "translate(28px, -34px) scale(0.94)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        wiggle: "wiggle 3s ease-in-out infinite",
        "spin-slow": "spinSlow 22s linear infinite",
        marquee: "marquee 28s linear infinite",
        gradient: "gradientShift 14s ease infinite",
        shimmer: "shimmer 5s ease-in-out infinite",
        "drift-a": "driftA 20s ease-in-out infinite",
        "drift-b": "driftB 26s ease-in-out infinite",
        glow: "glowPulse 4.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
