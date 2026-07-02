import { Globe } from "lucide-react";

/**
 * Application footer.
 */
export function Footer() {
  return (
    <footer className="w-full py-4 px-4 text-center border-t border-white/[0.05]">
      <div className="flex items-center justify-center gap-2 text-[var(--color-text-muted)]">
        <Globe size={12} />
        <span className="text-[10px] uppercase tracking-[0.15em]">
          FIFA World Cup 2026 Knockout Stage Predictor
        </span>
      </div>
      <p className="text-[9px] text-white/20 mt-1">
        Not affiliated with FIFA. For entertainment purposes only.
      </p>
    </footer>
  );
}
