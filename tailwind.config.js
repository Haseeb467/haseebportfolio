/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brutalist: {
          yellow: "#FACC15",
          cyan: "#22D3EE",
          pink: "#F472B6",
          black: "#000000",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        brutalist: "8px 8px 0px 0px #000000",
        "brutalist-sm": "4px 4px 0px 0px #000000",
        "brutalist-lg": "12px 12px 0px 0px #000000",
      },
      borderWidth: {
        3: "3px",
        4: "4px",
        6: "6px",
        8: "8px",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
