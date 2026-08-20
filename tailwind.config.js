/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryBg: "#F8F9FA",
        surfaceCard: "#FFFFFF",
        electricBlue: "#0052FF",
        cyanGlow: "#00D4FF",
        slateDark: "#334155",
        slateMuted: "#64748B",
        techBorder: "rgba(0, 82, 255, 0.08)",
        techBorderHover: "rgba(0, 212, 255, 0.35)",
      },
      fontFamily: {
        title: ["'Syne'", "sans-serif"],
        body: ["'Be Vietnam Pro'", "sans-serif"],
      },
      borderRadius: {
        'dashboard': '24px',
        'bento': '16px',
      },
      boxShadow: {
        'soft-card': '0px 10px 40px -10px rgba(0, 0, 0, 0.04)',
        'cyan-glow': '0px 15px 50px -5px rgba(0, 212, 255, 0.18)',
        'electric-glow': '0px 12px 36px -4px rgba(0, 82, 255, 0.22)',
      },
      letterSpacing: {
        'tighter-title': '-0.02em',
      },
    },
  },
  plugins: [],
};
