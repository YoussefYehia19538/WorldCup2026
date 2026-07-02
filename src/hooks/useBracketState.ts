import { useState, useCallback, useEffect } from "react";
import type { Match, Team } from "@/types";
import { createInitialBracket } from "@/data/teams";
import { advanceTeam, resetDownstream, isBracketComplete, getWinningPath, randomPredictions } from "@/data/bracket";

const STORAGE_KEY = "wc2026-v2";

function loadSaved(): { matches: Match[]; champion: Team | null } | null {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (s) { const d = JSON.parse(s); if (d.matches?.length > 0) return d; }
  } catch {}
  return null;
}

export function useBracketState() {
  const saved = loadSaved();
  const [matches, setMatches] = useState<Match[]>(saved?.matches ?? createInitialBracket());
  const [champion, setChampion] = useState<Team | null>(saved?.champion ?? null);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ matches, champion })); } catch {}
  }, [matches, champion]);

  const selectWinner = useCallback((matchId: string, winner: Team) => {
    setMatches((prev) => {
      const match = prev.find((m) => m.id === matchId);
      if (!match) return prev;

      // Toggle off
      if (match.winner?.id === winner.id) {
        const updated = resetDownstream(prev, matchId);
        const f = updated.find((m) => m.round === "final");
        setChampion(f?.winner ?? null);
        return updated;
      }

      let updated = resetDownstream(prev, matchId);
      updated = advanceTeam(updated, matchId, winner);

      // Mark completed
      const idx = updated.findIndex((m) => m.id === matchId);
      if (idx !== -1) {
        updated[idx].status = "completed";
        updated[idx].score = { team1: 0, team2: 0 };
      }

      const f = updated.find((m) => m.round === "final");
      setChampion(f?.winner ?? null);
      return updated;
    });
  }, []);

  const resetBracket = useCallback(() => {
    setMatches(createInitialBracket());
    setChampion(null);
  }, []);

  const randomize = useCallback(() => {
    setMatches((prev) => {
      const updated = randomPredictions(prev);
      const f = updated.find((m) => m.round === "final");
      setChampion(f?.winner ?? null);
      return updated;
    });
  }, []);

  return { matches, champion, selectWinner, resetBracket, randomize, winningPath: getWinningPath(matches), complete: isBracketComplete(matches) };
}
