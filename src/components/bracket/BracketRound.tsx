import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface BracketRoundProps {
  label: string;
  children: ReactNode;
  side?: "left" | "right" | "center";
}

/**
 * Renders a column of matches for a specific bracket round.
 */
export function BracketRound({ label, children, side = "center" }: BracketRoundProps) {
  return (
    <div
      className={`
        flex flex-col
        ${side === "center" ? "items-center" : side === "left" ? "items-end" : "items-start"}
      `}
    >
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`
          mb-2 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.15em] font-semibold
          ${side === "center"
            ? "bg-[var(--color-gold)]/15 text-[var(--color-gold)] border border-[var(--color-gold)]/20"
            : "bg-white/5 text-white/40 border border-white/10"
          }
        `}
      >
        {label}
      </motion.div>

      <div className="flex flex-col gap-2">
        {children}
      </div>
    </div>
  );
}
