import { useState } from "react";

export default function SearchBar() {
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={`relative w-full md:w-[420px] transition ${
        focused ? "scale-[1.02]" : ""
      }`}
    >
      <div
        className={`absolute inset-0 rounded-xl bg-glow blur-[40px] transition-opacity pointer-events-none ${
          focused ? "opacity-50" : "opacity-0"
        }`}
      />

      <input
        placeholder="Search adventures..."
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="relative w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-textSecondary focus:outline-none focus:ring-2 focus:ring-accent"
      />
    </div>
  );
}
