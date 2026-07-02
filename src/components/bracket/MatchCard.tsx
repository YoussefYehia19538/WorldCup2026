import { motion } from "framer-motion";
import type { Match } from "@/types";
import { TeamCard } from "./TeamCard";

interface MatchCardProps {
  match: Match;
  winningPath: Set<string>;
  onSelectWinner: (matchId: string, team: import("@/types").Team) => void;
  compact?: boolean;
}

export function MatchCard({
  match,
  winningPath,
  onSelectWinner,
  compact = false,
}: MatchCardProps) {
  const isCompleted = match.status === "completed";
  const isOnPath = winningPath.has(match.id);
  const canSelect = !!(match.team1 && match.team2) && !isCompleted;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`
        rounded-xl overflow-hidden transition-all duration-300
        ${compact ? "w-[170px]" : "w-[200px]"}
        ${isOnPath
          ? "bg-gradient-to-b from-[var(--color-neon-blue)]/[0.06] to-transparent border border-[var(--color-neon-blue)]/20"
          : "glass-card"
        }
        ${match.round === "final" ? "border-[var(--color-gold)]/30 bg-gradient-to-b from-[var(--color-gold)]/[0.06] to-transparent !w-[220px]" : ""}
      `}
    >
      <div className={`${compact ? "p-2" : "p-2.5"} space-y-1`}>
        <TeamCard
          team={match.team1}
          isWinner={match.winner?.id === match.team1?.id}
          isLoser={isCompleted && match.winner?.id !== match.team1?.id}
          onClick={canSelect ? () => onSelectWinner(match.id, match.team1!) : undefined}
          disabled={!canSelect}
          compact={compact}
        />
        <div className="flex items-center gap-2 px-2">
          <div className="h-px flex-1 bg-white/8" />
          <span className="text-[10px] text-white/25 font-semibold">VS</span>
          <div className="h-px flex-1 bg-white/8" />
        </div>
        <TeamCard
          team={match.team2}
          isWinner={match.winner?.id === match.team2?.id}
          isLoser={isCompleted && match.winner?.id !== match.team2?.id}
          onClick={canSelect ? () => onSelectWinner(match.id, match.team2!) : undefined}
          disabled={!canSelect}
          compact={compact}
        />
      </div>
      {isCompleted && match.score && (
        <div className="px-3 pb-2">
          <div className="text-[10px] text-center text-white/30 font-mono">
            {match.score.team1}-{match.score.team2}
            {match.score.penalties && (
              <span className="text-[var(--color-gold)] ml-1">({match.score.penalties.team1}-{match.score.penalties.team2}p)</span>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}
