import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ro: {
          cream: '#FCF9F2',
          terra: '#B33F2A',     // Slightly deeper red for better contrast
          mustard: '#D99830',   // More "Golden" mustard
          green: '#24452C',
          wood: '#2D241E',      // Near black-brown for readability
          stone: '#F0EBE3',
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'], 
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;