/** Represents a national football team */
export interface Team {
  id: string;
  name: string;
  code: string;
}

/** Score for a match */
export interface Score {
  team1: number;
  team2: number;
  penalties?: { team1: number; team2: number };
  extraTime?: boolean;
}

/** A single match in the bracket */
export interface Match {
  id: string;
  round: Round;
  bracket: "left" | "right";
  position: number;
  team1: Team | null;
  team2: Team | null;
  winner: Team | null;
  score: Score | null;
  status: "completed" | "live" | "upcoming";
  venue?: string;
  matchNumber?: number;
}

/** Bracket rounds */
export type Round =
  | "round-of-32"
  | "round-of-16"
  | "quarter-final"
  | "semi-final"
  | "third-place"
  | "final";
