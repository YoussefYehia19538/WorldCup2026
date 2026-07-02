import type { Team, Match } from "@/types";

export const TEAMS: Team[] = [
  { id: "mex", name: "Mexico", code: "mx" },
  { id: "rsa", name: "South Africa", code: "za" },
  { id: "sui", name: "Switzerland", code: "ch" },
  { id: "can", name: "Canada", code: "ca" },
  { id: "bra", name: "Brazil", code: "br" },
  { id: "mar", name: "Morocco", code: "ma" },
  { id: "usa", name: "USA", code: "us" },
  { id: "aus", name: "Australia", code: "au" },
  { id: "ger", name: "Germany", code: "de" },
  { id: "civ", name: "Cote d'Ivoire", code: "ci" },
  { id: "ned", name: "Netherlands", code: "nl" },
  { id: "jpn", name: "Japan", code: "jp" },
  { id: "bel", name: "Belgium", code: "be" },
  { id: "egy", name: "Egypt", code: "eg" },
  { id: "esp", name: "Spain", code: "es" },
  { id: "cpv", name: "Cape Verde", code: "cv" },
  { id: "fra", name: "France", code: "fr" },
  { id: "nor", name: "Norway", code: "no" },
  { id: "arg", name: "Argentina", code: "ar" },
  { id: "aut", name: "Austria", code: "at" },
  { id: "col", name: "Colombia", code: "co" },
  { id: "por", name: "Portugal", code: "pt" },
  { id: "eng", name: "England", code: "gb-eng" },
  { id: "cro", name: "Croatia", code: "hr" },
  { id: "par", name: "Paraguay", code: "py" },
  { id: "swe", name: "Sweden", code: "se" },
  { id: "ecu", name: "Ecuador", code: "ec" },
  { id: "sen", name: "Senegal", code: "sn" },
  { id: "dza", name: "Algeria", code: "dz" },
  { id: "cod", name: "DR Congo", code: "cd" },
  { id: "gha", name: "Ghana", code: "gh" },
  { id: "bos", name: "Bosnia", code: "ba" },
];

export function getTeamById(id: string): Team | undefined {
  return TEAMS.find((t) => t.id === id);
}

export const ROUND_NAMES: Record<string, string> = {
  "round-of-32": "Round of 32",
  "round-of-16": "Round of 16",
  "quarter-final": "Quarter Finals",
  "semi-final": "Semi Finals",
  "third-place": "Third Place",
  "final": "Final",
};

/*
  Bracket structure: 16 R32 matches → 8 R16 → 4 QF → 2 SF → Final
  Left bracket (8 R32) feeds left R16/QF/SF → left side of Final
  Right bracket (8 R32) feeds right R16/QF/SF → right side of Final

  R32 pairs feed into R16 as:
    R32[0]+R32[1] → R16[0]
    R32[2]+R32[3] → R16[1]
    R32[4]+R32[5] → R16[2]
    R32[6]+R32[7] → R16[3]
  R16 pairs feed into QF:
    R16[0]+R16[1] → QF[0]
    R16[2]+R16[3] → QF[1]
  QF pairs feed into SF:
    QF[0]+QF[1] → SF
  SF feeds into Final
*/

interface R32Def {
  id: string;
  t1: string;
  t2: string;
  winner?: string;
  score?: string;
}

const LEFT_R32: R32Def[] = [
  { id: "r32-l-0", t1: "ger", t2: "par", winner: "par", score: "1-1 (3-4p)" },
  { id: "r32-l-1", t1: "ned", t2: "mar", winner: "mar", score: "1-1 (2-3p)" },
  { id: "r32-l-2", t1: "rsa", t2: "can", winner: "can", score: "0-1" },
  { id: "r32-l-3", t1: "esp", t2: "aut", winner: "esp", score: "1-0" },
  { id: "r32-l-4", t1: "fra", t2: "swe", winner: "fra", score: "3-0" },
  { id: "r32-l-5", t1: "usa", t2: "bos", winner: "usa", score: "2-0" },
  { id: "r32-l-6", t1: "mex", t2: "ecu", winner: "mex", score: "2-0" },
  { id: "r32-l-7", t1: "bel", t2: "sen", winner: "bel", score: "3-2 (AET)" },
];

const RIGHT_R32: R32Def[] = [
  { id: "r32-r-0", t1: "bra", t2: "jpn", winner: "bra", score: "2-1" },
  { id: "r32-r-1", t1: "civ", t2: "nor", winner: "nor", score: "1-2" },
  { id: "r32-r-2", t1: "sui", t2: "dza" },
  { id: "r32-r-3", t1: "col", t2: "gha" },
  { id: "r32-r-4", t1: "arg", t2: "cpv" },
  { id: "r32-r-5", t1: "aus", t2: "egy" },
  { id: "r32-r-6", t1: "por", t2: "cro" },
  { id: "r32-r-7", t1: "eng", t2: "cod", winner: "eng", score: "2-1" },
];

function buildR32(defs: R32Def[], bracket: "left" | "right"): Match[] {
  return defs.map((d, i) => {
    const t1 = getTeamById(d.t1) ?? null;
    const t2 = getTeamById(d.t2) ?? null;
    const winner = d.winner ? getTeamById(d.winner) ?? null : null;
    return {
      id: d.id,
      round: "round-of-32" as const,
      bracket,
      position: i,
      team1: t1,
      team2: t2,
      winner,
      score: d.score ? parseScore(d.score) : null,
      status: winner ? ("completed" as const) : ("upcoming" as const),
    };
  });
}

function buildR16FromR32(r32: Match[], bracket: "left" | "right"): Match[] {
  const matches: Match[] = [];
  for (let i = 0; i < 4; i++) {
    const m1 = r32[i * 2];
    const m2 = r32[i * 2 + 1];
    matches.push({
      id: `r16-${bracket.charAt(0)}-${i}`,
      round: "round-of-16",
      bracket,
      position: i,
      team1: m1?.winner ?? null,
      team2: m2?.winner ?? null,
      winner: null,
      score: null,
      status: "upcoming",
    });
  }
  return matches;
}

function buildQFFromR16(r16: Match[], bracket: "left" | "right"): Match[] {
  const matches: Match[] = [];
  for (let i = 0; i < 2; i++) {
    const m1 = r16[i * 2];
    const m2 = r16[i * 2 + 1];
    matches.push({
      id: `qf-${bracket.charAt(0)}-${i}`,
      round: "quarter-final",
      bracket,
      position: i,
      team1: m1?.winner ?? null,
      team2: m2?.winner ?? null,
      winner: null,
      score: null,
      status: "upcoming",
    });
  }
  return matches;
}

function buildSFFromQF(qf: Match[], bracket: "left" | "right"): Match {
  return {
    id: `sf-${bracket.charAt(0)}`,
    round: "semi-final",
    bracket,
    position: 0,
    team1: qf[0]?.winner ?? null,
    team2: qf[1]?.winner ?? null,
    winner: null,
    score: null,
    status: "upcoming",
  };
}

function parseScore(score: string): import("@/types").Score {
  const penMatch = score.match(/\((\d+)-(\d+)p\)/);
  const penalties = penMatch
    ? { team1: parseInt(penMatch[1]), team2: parseInt(penMatch[2]) }
    : undefined;
  const mainScore = score.replace(/\s*\(.*\)/, "");
  const [t1, t2] = mainScore.split("-").map(Number);
  return { team1: t1, team2: t2, penalties, extraTime: score.includes("AET") };
}

export function createInitialBracket(): Match[] {
  const leftR32 = buildR32(LEFT_R32, "left");
  const rightR32 = buildR32(RIGHT_R32, "right");
  const leftR16 = buildR16FromR32(leftR32, "left");
  const rightR16 = buildR16FromR32(rightR32, "right");
  const leftQF = buildQFFromR16(leftR16, "left");
  const rightQF = buildQFFromR16(rightR16, "right");
  const leftSF = buildSFFromQF(leftQF, "left");
  const rightSF = buildSFFromQF(rightQF, "right");

  return [
    ...leftR32, ...rightR32,
    ...leftR16, ...rightR16,
    ...leftQF, ...rightQF,
    leftSF, rightSF,
    {
      id: "tp-0", round: "third-place", bracket: "left", position: 0,
      team1: null, team2: null, winner: null, score: null, status: "upcoming",
    },
    {
      id: "final-0", round: "final", bracket: "left", position: 0,
      team1: null, team2: null, winner: null, score: null, status: "upcoming",
    },
  ];
}
