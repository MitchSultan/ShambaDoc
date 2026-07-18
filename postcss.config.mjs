const config = {
  theme: {
    extend: {
      colors: {
        ink: "#16211A",       // near-black forest ink — body text, dark surfaces
        parchment: "#F3EFDD", // paper background — light surfaces, cards
        forest: "#1F3D2B",    // primary brand green — hero bg, buttons
        amber: "#E2932E",     // alert/CTA accent — diagnostic flag color
        rust: "#9C5A34",      // soil accent — dividers, secondary marks
        teal: "#2F6E68",      // category/tag accent — knowledge base links
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(100%)", opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        scan: "scan 2.8s ease-in-out 1",
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
