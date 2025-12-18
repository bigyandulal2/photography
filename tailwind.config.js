/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",       // For App Router (Next.js 13+)
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",     // For Pages Router
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // Your components folder
    "./src/**/*.{js,ts,jsx,tsx,mdx}",        // If you use a src/ directory
  ],
  theme: {
    extend: {
      colors: {
        primary: "#d20000",
        footer:"#a1a1a1",
        outline:"#5858588c"
      },
    },
  },
  plugins: [],
}