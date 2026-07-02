import { motion } from "framer-motion";
import { getFlagUrl } from "@/lib/utils";
import type { Team } from "@/types";

interface TeamCardProps {
  team: Team | null;
  isWinner: boolean;
  isLoser: boolean;
  onClick?: () => void;
  disabled?: boolean;
  compact?: boolean;
}

export function TeamCard({
  team,
  isWinner,
  isLoser,
  onClick,
  disabled = false,
  compact = false,
}: TeamCardProps) {
  if (!team) {
    return (
      <div className={`flex items-center gap-3 ${compact ? "px-3 py-2.5" : "px-4 py-3"} rounded-lg border border-dashed border-white/10`}>
        <div className={`${compact ? "w-10 h-7" : "w-12 h-8"} bg-white/5 rounded-sm flex-shrink-0`} />
        <span className={`${compact ? "text-xs" : "text-sm"} text-white/20 italic`}>TBD</span>
      </div>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || !onClick}
      whileHover={!disabled && onClick ? { scale: 1.02, x: 3 } : undefined}
      whileTap={!disabled && onClick ? { scale: 0.97 } : undefined}
      className={`
        flex items-center gap-2.5 w-full rounded-lg transition-all duration-200 text-left group
        ${compact ? "px-3 py-2" : "px-3.5 py-2.5"}
        ${isWinner
          ? "bg-[var(--color-neon-blue)]/10 border border-[var(--color-neon-blue)]/30 shadow-[0_0_12px_rgba(0,180,255,0.12)]"
          : isLoser
          ? "bg-white/[0.02] border border-white/5 opacity-35"
          : "bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.08] hover:border-white/20"
        }
        ${onClick && !disabled ? "cursor-pointer" : "cursor-default"}
      `}
    >
      <img
        src={getFlagUrl(team.code)}
        alt={team.name}
        className={`${compact ? "w-9 h-6" : "w-11 h-7"} object-cover rounded-sm shadow-md flex-shrink-0`}
        loading="lazy"
      />
      <span className={`
        font-medium truncate flex-1 text-sm
        ${isWinner ? "text-[var(--color-neon-blue)]" : isLoser ? "text-white/40" : "text-white/85 group-hover:text-white"}
      `}>
        {team.name}
      </span>
      {onClick && !disabled && (
        <div className={`w-2 h-2 rounded-full flex-shrink-0 transition-all ${isWinner ? "bg-[var(--color-neon-blue)] shadow-[0_0_6px_rgba(0,180,255,0.5)]" : "bg-white/10 group-hover:bg-white/30"}`} />
      )}
    </motion.button>
  );
}
