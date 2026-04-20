import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}

export default function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const base = "px-6 py-3 rounded-xl text-base font-semibold transition-all disabled:opacity-50 active:scale-95";
  const variants = {
    primary: "bg-teal-600 text-white hover:bg-teal-700 shadow-md hover:shadow-lg",
    secondary: "bg-slate-700 text-slate-200 hover:bg-slate-600 border-2 border-slate-600",
    ghost: "bg-transparent hover:bg-slate-800 text-slate-300",
  };
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
