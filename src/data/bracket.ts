import type { Match, Team } from "@/types";

/** Advance a team to the next round after a match is won */
export function advanceTeam(
  matches: Match[],
  matchId: string,
  winner: Team
): Match[] {
  const updated = matches.map((m) => ({ ...m }));
  const idx = updated.findIndex((m) => m.id === matchId);
  if (idx === -1) return matches;

  const match = updated[idx];
  match.winner = winner;

  // Find which match this feeds into
  const nextMatch = findFeederTarget(updated, match);
  if (nextMatch) {
    const slot = getSlot(match);
    if (slot === 0) nextMatch.team1 = winner;
    else nextMatch.team2 = winner;
  }

  // Handle semi-final → final + third-place
  if (match.round === "semi-final") {
    const loser = match.team1?.id === winner.id ? match.team2 : match.team1;
    const final = updated.find((m) => m.id === "final-0");
    const tp = updated.find((m) => m.id === "tp-0");

    if (match.bracket === "left") {
      if (final) final.team1 = winner;
      if (tp && loser) tp.team1 = loser;
    } else {
      if (final) final.team2 = winner;
      if (tp && loser) tp.team2 = loser;
    }
  }

  return updated;
}

/** Which match does a given match feed its winner into? */
function findFeederTarget(matches: Match[], source: Match): Match | null {
  if (source.round === "semi-final") return null; // handled separately

  if (source.round === "round-of-32") {
    // R32 pair (0,1) → R16[0], (2,3) → R16[1], (4,5) → R16[2], (6,7) → R16[3]
    const r16Pos = Math.floor(source.position / 2);
    return matches.find(
      (m) => m.round === "round-of-16" && m.bracket === source.bracket && m.position === r16Pos
    ) ?? null;
  }

  if (source.round === "round-of-16") {
    const qfPos = Math.floor(source.position / 2);
    return matches.find(
      (m) => m.round === "quarter-final" && m.bracket === source.bracket && m.position === qfPos
    ) ?? null;
  }

  if (source.round === "quarter-final") {
    return matches.find(
      (m) => m.round === "semi-final" && m.bracket === source.bracket
    ) ?? null;
  }

  return null;
}

/** Determine slot (0 = team1, 1 = team2) in the target match */
function getSlot(match: Match): number {
  return match.position % 2 === 0 ? 0 : 1;
}

/** Reset all downstream matches when source changes */
export function resetDownstream(matches: Match[], changedId: string): Match[] {
  const updated = matches.map((m) => ({ ...m }));
  const changed = updated.find((m) => m.id === changedId);
  if (!changed) return updated;

  changed.winner = null;

  const roundOrder = [
    "round-of-32", "round-of-16", "quarter-final",
    "semi-final", "third-place", "final",
  ];
  const idx = roundOrder.indexOf(changed.round);

  // Clear everything downstream
  for (let i = idx + 1; i < roundOrder.length; i++) {
    updated.filter((m) => m.round === roundOrder[i]).forEach((m) => {
      m.team1 = null;
      m.team2 = null;
      m.winner = null;
      m.score = null;
      m.status = "upcoming";
    });
  }

  // Rebuild R16 from R32 winners
  if (changed.round === "round-of-32") {
    rebuildFromR32(updated, changed.bracket);
  }

  return updated;
}

/** Rebuild R16 → QF → SF from R32 winners */
function rebuildFromR32(matches: Match[], bracket: "left" | "right"): void {
  const r32 = matches.filter((m) => m.round === "round-of-32" && m.bracket === bracket);
  const r16 = matches.filter((m) => m.round === "round-of-16" && m.bracket === bracket);

  // R16: pair R32[0]+[1]→R16[0], [2]+[3]→R16[1], etc.
  for (let i = 0; i < 4; i++) {
    const m1 = r32[i * 2];
    const m2 = r32[i * 2 + 1];
    const target = r16[i];
    if (target) {
      target.team1 = m1?.winner ?? null;
      target.team2 = m2?.winner ?? null;
      target.winner = null;
      target.score = null;
      target.status = "upcoming";
    }
  }

  // QF: rebuild from R16
  const qf = matches.filter((m) => m.round === "quarter-final" && m.bracket === bracket);
  for (let i = 0; i < 2; i++) {
    const m1 = r16[i * 2];
    const m2 = r16[i * 2 + 1];
    const target = qf[i];
    if (target) {
      target.team1 = m1?.winner ?? null;
      target.team2 = m2?.winner ?? null;
      target.winner = null;
      target.score = null;
      target.status = "upcoming";
    }
  }

  // SF: rebuild from QF
  const sf = matches.find((m) => m.round === "semi-final" && m.bracket === bracket);
  if (sf) {
    sf.team1 = qf[0]?.winner ?? null;
    sf.team2 = qf[1]?.winner ?? null;
    sf.winner = null;
    sf.score = null;
    sf.status = "upcoming";
  }
}

export function isBracketComplete(matches: Match[]): boolean {
  const final = matches.find((m) => m.round === "final");
  return !!final?.winner;
}

export function getWinningPath(matches: Match[]): Set<string> {
  const path = new Set<string>();
  matches.forEach((m) => { if (m.winner) path.add(m.id); });
  return path;
}

export function randomPredictions(matches: Match[]): Match[] {
  const updated = matches.map((m) => ({ ...m }));
  const rounds = ["round-of-32", "round-of-16", "quarter-final", "semi-final"];

  for (const round of rounds) {
    updated.filter((m) => m.round === round).forEach((match) => {
      if (!match.winner && match.team1 && match.team2) {
        match.winner = Math.random() < 0.5 ? match.team1 : match.team2;
        match.score = { team1: Math.floor(Math.random() * 4), team2: Math.floor(Math.random() * 4) };
        match.status = "completed";
      }
    });

    // Advance
    updated.filter((m) => m.round === round && m.winner).forEach((match) => {
      const target = findFeederTarget(updated, match);
      if (target) {
        const slot = getSlot(match);
        if (slot === 0) target.team1 = match.winner;
        else target.team2 = match.winner;
      }
      if (match.round === "semi-final") {
        const loser = match.team1?.id === match.winner!.id ? match.team2 : match.team1;
        const final = updated.find((m) => m.id === "final-0");
        const tp = updated.find((m) => m.id === "tp-0");
        if (match.bracket === "left") {
          if (final) final.team1 = match.winner;
          if (tp && loser) tp.team1 = loser;
        } else {
          if (final) final.team2 = match.winner;
          if (tp && loser) tp.team2 = loser;
        }
      }
    });
  }

  // Final
  const final = updated.find((m) => m.id === "final-0");
  if (final?.team1 && final?.team2 && !final.winner) {
    final.winner = Math.random() < 0.5 ? final.team1 : final.team2;
    final.status = "completed";
  }
  // Third place
  const tp = updated.find((m) => m.id === "tp-0");
  if (tp?.team1 && tp?.team2 && !tp.winner) {
    tp.winner = Math.random() < 0.5 ? tp.team1 : tp.team2;
    tp.status = "completed";
  }

  return updated;
}
