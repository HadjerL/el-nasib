const config = {
  // 1️⃣  Tell Tailwind where to scan for class names
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",   // what you already had
    "./src/app/**/*.{js,ts,jsx,tsx}",        // Next.js /app router
    "./src/components/**/*.{js,ts,jsx,tsx}", // shared components
    "./src/ui/**/*.{js,ts,jsx,tsx}", // shared components
    "./src/drizzle/**/*.{js,ts,jsx,tsx}",    // your Drizzle models / utils
  ],

  // 2️⃣  Keep dynamically‑generated class names out of PurgeCSS’s trash‑bin
  safelist: [
    "gap-4",
    "p-2",
    "min-h-16",
    // add anything you build via string interpolation
  ],

  // 3️⃣  Your custom theme
  theme: {
    extend: {
      colors: {
        primary: "#1b1c1d",
        secondary: "#00a63e",
      },
      textColor: {
        primary: "#1b1c1d",
        secondary: "#00a63e",
      },
      borderColor: {
        primary: "#1b1c1d",
        secondary: "#00a63e",
      },
    },
  },
  plugins: ["@tailwindcss/postcss"],
};

export default config;
