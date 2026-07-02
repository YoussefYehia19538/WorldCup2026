import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** Shadcn-inspired Button component */
export function Button({
  children,
  className,
  variant = "default",
  size = "default",
  ...props
}: {
  children: ReactNode;
  className?: string;
  variant?: "default" | "outline" | "ghost" | "gold" | "neon";
  size?: "default" | "sm" | "lg" | "icon";
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed font-[family-name:var(--font-body)]";

  const variants: Record<string, string> = {
    default:
      "bg-white/10 text-white hover:bg-white/20 border border-white/10",
    outline:
      "border border-white/20 text-white hover:bg-white/10",
    ghost:
      "text-white/70 hover:text-white hover:bg-white/10",
    gold:
      "bg-gradient-to-r from-[var(--color-gold)] to-[var(--color-gold-light)] text-black font-semibold hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]",
    neon:
      "bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-blue-dim)] text-white font-semibold hover:shadow-[0_0_20px_rgba(0,180,255,0.4)]",
  };

  const sizes: Record<string, string> = {
    default: "px-4 py-2 text-sm",
    sm: "px-3 py-1.5 text-xs",
    lg: "px-6 py-3 text-base",
    icon: "p-2",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
