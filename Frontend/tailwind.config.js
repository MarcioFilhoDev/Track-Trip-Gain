/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        canvas: "#F5F7F3",
        surface: "#FFFFFF",
        ink: "#26352E",
        muted: "#78857D",
        line: "#DADADA",
        primary: "#496B59",
        "primary-dark": "#385645",
        "primary-soft": "#E9F0EA",
        accent: "#D8AD7B",
      },
    },
  },
  plugins: [],
};
