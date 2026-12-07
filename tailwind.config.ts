import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "var(--color-cream)",
        "cream-soft": "var(--color-cream-soft)",
        blush: "var(--color-blush)",
        "dusty-rose": "var(--color-dusty-rose)",
        sage: "var(--color-sage)",
        champagne: "var(--color-champagne)",
        cocoa: "var(--color-cocoa)",
        "cocoa-soft": "var(--color-cocoa-soft)",
        mauve: "var(--color-mauve)",
        paper: "var(--color-paper)",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-dancing-script)", "cursive"],
      },
      boxShadow: {
        editorial: "0 18px 45px -18px rgba(89, 67, 63, 0.16)",
        polaroid: "0 12px 28px -8px rgba(89, 67, 63, 0.18), 0 2px 6px rgba(89, 67, 63, 0.06)",
        envelope: "0 24px 55px -15px rgba(89, 67, 63, 0.22)",
        card: "0 8px 24px -6px rgba(89, 67, 63, 0.12)",
      },
      borderRadius: {
        editorial: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;

