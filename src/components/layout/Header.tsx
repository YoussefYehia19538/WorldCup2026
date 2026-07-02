import { motion } from "framer-motion";
import { Trophy, Globe } from "lucide-react";

/**
 * Application header with branding.
 */
export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full py-3 px-4 md:px-6 flex items-center justify-between glass border-b border-white/[0.05]"
    >
      <div className="flex items-center gap-2">
        <Trophy className="text-[var(--color-gold)]" size={20} />
        <span className="font-[family-name:var(--font-title)] text-lg tracking-wider hidden sm:inline">
          WC 2026
        </span>
      </div>

      <div className="flex items-center gap-1 text-[var(--color-text-muted)]">
        <Globe size={14} />
        <span className="text-[10px] uppercase tracking-[0.15em]">
          Knockout Stage Predictor
        </span>
      </div>
    </motion.header>
  );
}
