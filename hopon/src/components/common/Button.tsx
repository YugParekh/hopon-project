import React from "react";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {

  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props   // 🔥 forward ALL props (disabled, onClick, type etc)
}: ButtonProps) {

  const base =
    "px-4 py-3 rounded-xl font-medium transition-all duration-200";

  const styles = {
    primary:
      "bg-indigo-500 hover:bg-indigo-600 text-white",

    secondary:
      "bg-white/10 hover:bg-white/20 text-white border border-white/10",
  };

  return (
    <button
      className={`${base} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
