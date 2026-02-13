/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
   extend: {
  colors: {
    base: "#020617",
    surface: "#0b1220",
    textPrimary: "#f9fafb",
    textSecondary: "#9ca3af",
    accent: "#38bdf8",
  },
  backgroundImage: {
    hero:
      "radial-gradient(1000px circle at 20% 10%, rgba(56,189,248,0.25) 0%, transparent 40%), radial-gradient(1000px circle at 80% 20%, rgba(168,85,247,0.25) 0%, transparent 40%), linear-gradient(180deg, #020617 0%, #020617 100%)",
    glow:
      "linear-gradient(135deg, #38bdf8 0%, #6366f1 40%, #a855f7 70%, #ec4899 100%)",
    card:
      "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
  },
  boxShadow: {
    glow: "0 0 60px rgba(99,102,241,0.45)",
    soft: "0 12px 40px rgba(0,0,0,0.45)",
  },
}


  },
  plugins: [],
};

