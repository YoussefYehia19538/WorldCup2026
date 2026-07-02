import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RotateCcw, Shuffle, Share2, Download, Volume2, VolumeX,
  ChevronDown, ChevronUp, MoveHorizontal,
} from "lucide-react";
import { toPng } from "html-to-image";
import { useBracketState } from "@/hooks/useBracketState";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TrophySection } from "@/components/TrophySection";
import { ChampionCard } from "@/components/ChampionCard";
import { MatchCard } from "@/components/bracket/MatchCard";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Button } from "@/components/ui/button";
import { ToastContainer, showToast } from "@/components/ui/toast";
import type { Match, Team } from "@/types";

function App() {
  const { matches, champion, selectWinner, resetBracket, randomize, winningPath } = useBracketState();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const bracketRef = useRef<HTMLDivElement>(null);

  const playSound = useCallback(() => {
    if (!soundEnabled) return;
    try {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.connect(g); g.connect(ctx.destination);
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.05);
      g.gain.setValueAtTime(0.1, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.15);
    } catch {}
  }, [soundEnabled]);

  const handleSelect = useCallback((id: string, team: Team) => {
    selectWinner(id, team);
    playSound();
  }, [selectWinner, playSound]);

  const handleShare = useCallback(async () => {
    const f = matches.find((m) => m.round === "final");
    if (!f?.winner) { showToast("Complete the bracket first!", "error"); return; }
    try {
      await navigator.clipboard.writeText(`My FIFA World Cup 2026 Champion: ${f.winner.name}\n${window.location.href}`);
      showToast("Copied!", "success");
    } catch { showToast("Copy failed", "error"); }
  }, [matches]);

  const handleExport = useCallback(async () => {
    if (!bracketRef.current) return;
    try {
      showToast("Generating...", "info");
      const url = await toPng(bracketRef.current, { backgroundColor: "#0a0a1a", pixelRatio: 2 });
      const a = document.createElement("a"); a.download = "wc2026-prediction.png"; a.href = url; a.click();
      showToast("Saved!", "success");
    } catch { showToast("Failed", "error"); }
  }, []);

  const g = (round: string, bracket?: "left" | "right") =>
    matches.filter((m) => m.round === round && (bracket ? m.bracket === bracket : true));
  const f = (round: string, bracket: "left" | "right") =>
    matches.find((m) => m.round === round && m.bracket === bracket) ?? null;

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-white flex flex-col relative">
      <ParticleBackground />
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] md:w-[900px] h-[400px] bg-[var(--color-neon-blue)]/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[var(--color-gold)]/[0.03] rounded-full blur-[100px]" />
      </div>

      <Header />
      <div className="flex-1 relative z-10">
        <TrophySection />

        <div className="flex flex-wrap items-center justify-center gap-2 px-4 mb-6">
          <Button variant="neon" size="sm" onClick={randomize}><Shuffle size={14} />Random</Button>
          <Button variant="outline" size="sm" onClick={resetBracket}><RotateCcw size={14} />Reset</Button>
          <Button variant="outline" size="sm" onClick={handleShare}><Share2 size={14} />Share</Button>
          <Button variant="outline" size="sm" onClick={handleExport}><Download size={14} />Export</Button>
          <Button variant="ghost" size="icon" onClick={() => setSoundEnabled(!soundEnabled)}>
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </Button>
        </div>

        <AnimatePresence>{champion && <ChampionCard champion={champion} />}</AnimatePresence>

        {/* ===== DESKTOP: Full bracket ===== */}
        <div ref={bracketRef} className="hidden xl:block pb-8">
          <div className="text-center mb-2 text-[10px] text-white/25 flex items-center justify-center gap-2">
            <MoveHorizontal size={12} />Scroll to see full bracket
          </div>
          <div className="overflow-x-auto bracket-scroll">
            <div className="min-w-[1300px] px-6 mx-auto">
              <div className="flex items-start justify-center">
                {/* LEFT */}
                <BracketHalf r32={g("round-of-32","left")} r16={g("round-of-16","left")}
                  qf={g("quarter-final","left")} sf={f("semi-final","left")}
                  wp={winningPath} onPick={handleSelect} side="left" />

                {/* CENTER */}
                <div className="flex flex-col items-center gap-4 mx-3 pt-20 flex-shrink-0">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)] font-bold">Final</div>
                  {matches.find(m => m.id === "final-0") && (
                    <div className="relative">
                      <div className="absolute -inset-1.5 bg-gradient-to-r from-[var(--color-gold)]/20 via-[var(--color-gold)]/10 to-[var(--color-gold)]/20 rounded-2xl blur-sm" />
                      <div className="relative">
                        <MatchCard match={matches.find(m => m.id === "final-0")!} winningPath={winningPath} onSelectWinner={handleSelect} />
                      </div>
                    </div>
                  )}
                  {matches.find(m => m.id === "tp-0") && (
                    <div className="mt-4">
                      <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold mb-1 text-center">3rd Place</div>
                      <MatchCard match={matches.find(m => m.id === "tp-0")!} winningPath={winningPath} onSelectWinner={handleSelect} compact />
                    </div>
                  )}
                </div>

                {/* RIGHT */}
                <BracketHalf r32={g("round-of-32","right")} r16={g("round-of-16","right")}
                  qf={g("quarter-final","right")} sf={f("semi-final","right")}
                  wp={winningPath} onPick={handleSelect} side="right" />
              </div>
            </div>
          </div>
        </div>

        {/* ===== MOBILE: Stacked rounds ===== */}
        <div className="xl:hidden px-4 md:px-6 pb-8">
          <div className="max-w-[600px] mx-auto space-y-6">
            {/* Final & 3rd place */}
            <div className="flex flex-col items-center gap-3">
              {matches.find(m => m.id === "final-0") && (
                <div className="relative w-full">
                  <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-gold)]/20 via-[var(--color-gold)]/10 to-[var(--color-gold)]/20 rounded-2xl blur-sm" />
                  <div className="relative">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)] font-bold mb-2 text-center">Final</div>
                    <MatchCard match={matches.find(m => m.id === "final-0")!} winningPath={winningPath} onSelectWinner={handleSelect} />
                  </div>
                </div>
              )}
              {matches.find(m => m.id === "tp-0") && (
                <div className="w-full">
                  <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mb-1 text-center">3rd Place</div>
                  <MatchCard match={matches.find(m => m.id === "tp-0")!} winningPath={winningPath} onSelectWinner={handleSelect} compact />
                </div>
              )}
            </div>

            <MobileHalf title="Left Bracket" accent="text-[var(--color-neon-blue)]" border="border-[var(--color-neon-blue)]/20"
              r32={g("round-of-32","left")} r16={g("round-of-16","left")} qf={g("quarter-final","left")} sf={f("semi-final","left")}
              wp={winningPath} onPick={handleSelect} />

            <MobileHalf title="Right Bracket" accent="text-[var(--color-gold)]" border="border-[var(--color-gold)]/20"
              r32={g("round-of-32","right")} r16={g("round-of-16","right")} qf={g("quarter-final","right")} sf={f("semi-final","right")}
              wp={winningPath} onPick={handleSelect} />
          </div>
        </div>
      </div>
      <Footer />
      <ToastContainer />
    </div>
  );
}

/* ===== Desktop bracket half (left or right) ===== */
function BracketHalf({ r32, r16, qf, sf, wp, onPick, side }: {
  r32: Match[]; r16: Match[]; qf: Match[]; sf: Match | null;
  wp: Set<string>; onPick: (id: string, t: Team) => void; side: "left" | "right";
}) {
  const L = side === "left";
  return (
    <div className={`flex ${L ? "" : "flex-row-reverse"} items-start gap-0 flex-shrink-0`}>
      {/* R32 */}
      <div className="flex flex-col items-center">
        <RLabel t="Round of 32" />
        <div className="flex flex-col" style={{ gap: "4px" }}>
          {r32.map((m) => <MatchCard key={m.id} match={m} winningPath={wp} onSelectWinner={onPick} compact />)}
        </div>
      </div>
      <div className="flex items-center px-1 pt-8 flex-shrink-0">
        <Br h={r32.length * 68} s={side} a={r32.some((m) => m.winner)} />
      </div>
      {/* R16 */}
      <div className="flex flex-col items-center">
        <RLabel t="Round of 16" />
        <div className="flex flex-col" style={{ gap: "20px" }}>
          {r16.map((m) => <MatchCard key={m.id} match={m} winningPath={wp} onSelectWinner={onPick} compact />)}
        </div>
      </div>
      <div className="flex items-center px-1 pt-8 flex-shrink-0">
        <Br h={r16.length * 76} s={side} a={r16.some((m) => m.winner)} />
      </div>
      {/* QF */}
      <div className="flex flex-col items-center">
        <RLabel t="Quarter Finals" />
        <div className="flex flex-col" style={{ gap: "36px" }}>
          {qf.map((m) => <MatchCard key={m.id} match={m} winningPath={wp} onSelectWinner={onPick} compact />)}
        </div>
      </div>
      <div className="flex items-center px-1 pt-8 flex-shrink-0">
        <Br h={qf.length * 86} s={side} a={qf.some((m) => m.winner)} />
      </div>
      {/* SF */}
      <div className="flex flex-col items-center">
        <RLabel t="Semi Finals" />
        {sf && <MatchCard match={sf} winningPath={wp} onSelectWinner={onPick} compact />}
      </div>
    </div>
  );
}

/* ===== Mobile half ===== */
function MobileHalf({ title, accent, border, r32, r16, qf, sf, wp, onPick }: {
  title: string; accent: string; border: string;
  r32: Match[]; r16: Match[]; qf: Match[]; sf: Match | null;
  wp: Set<string>; onPick: (id: string, t: Team) => void;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>({
    sf: true, qf: true, r16: true, r32: true,
  });
  const tog = (k: string) => setOpen((p) => ({ ...p, [k]: !p[k] }));

  return (
    <div className={`border-l-2 ${border} pl-4`}>
      <h3 className={`font-[family-name:var(--font-title)] text-xl tracking-wider ${accent} mb-3`}>{title}</h3>
      <CR l="Semi Finals" o={open.sf} t={() => tog("sf")}>
        {sf && <MatchCard match={sf} winningPath={wp} onSelectWinner={onPick} />}
      </CR>
      <CR l="Quarter Finals" o={open.qf} t={() => tog("qf")}>
        <div className="grid grid-cols-2 gap-3">
          {qf.map((m) => <MatchCard key={m.id} match={m} winningPath={wp} onSelectWinner={onPick} compact />)}
        </div>
      </CR>
      <CR l="Round of 16" o={open.r16} t={() => tog("r16")}>
        <div className="grid grid-cols-2 gap-3">
          {r16.map((m) => <MatchCard key={m.id} match={m} winningPath={wp} onSelectWinner={onPick} compact />)}
        </div>
      </CR>
      <CR l="Round of 32" o={open.r32} t={() => tog("r32")}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {r32.map((m) => <MatchCard key={m.id} match={m} winningPath={wp} onSelectWinner={onPick} compact />)}
        </div>
      </CR>
    </div>
  );
}

function CR({ l, o, t, children }: { l: string; o: boolean; t: () => void; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <button onClick={t} className="flex items-center gap-2 w-full text-left mb-1.5 group">
        <span className="text-[11px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold group-hover:text-white/60 transition-colors">{l}</span>
        <div className="h-px flex-1 bg-white/5" />
        {o ? <ChevronUp size={12} className="text-white/30" /> : <ChevronDown size={12} className="text-white/30" />}
      </button>
      <AnimatePresence>
        {o && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RLabel({ t }: { t: string }) {
  return <div className="mb-2 px-2 py-0.5 rounded-full text-[9px] uppercase tracking-[0.15em] font-semibold bg-white/5 text-white/35 border border-white/5 whitespace-nowrap">{t}</div>;
}

function Br({ h, s, a }: { h: number; s: "left" | "right"; a: boolean }) {
  const hh = Math.max(h, 50);
  const w = 18;
  const c = a ? "var(--color-neon-blue)" : "rgba(255,255,255,0.12)";
  const g = a ? "drop-shadow(0 0 3px rgba(0,180,255,0.4))" : "none";
  if (s === "left") return (
    <svg width={w} height={hh} viewBox={`0 0 ${w} ${hh}`} style={{ filter: g, transition: "filter 0.5s" }}>
      <path d={`M ${w} 0 L ${w*.4} 0 L ${w*.4} ${hh/2} L 0 ${hh/2}`} fill="none" stroke={c} strokeWidth={1.5} style={{ transition: "stroke 0.5s" }} />
      <path d={`M ${w} ${hh} L ${w*.4} ${hh} L ${w*.4} ${hh/2}`} fill="none" stroke={c} strokeWidth={1.5} style={{ transition: "stroke 0.5s" }} />
      <circle cx={0} cy={hh/2} r={2} fill={c} />
    </svg>
  );
  return (
    <svg width={w} height={hh} viewBox={`0 0 ${w} ${hh}`} style={{ filter: g, transition: "filter 0.5s" }}>
      <path d={`M 0 0 L ${w*.6} 0 L ${w*.6} ${hh/2} L ${w} ${hh/2}`} fill="none" stroke={c} strokeWidth={1.5} style={{ transition: "stroke 0.5s" }} />
      <path d={`M 0 ${hh} L ${w*.6} ${hh} L ${w*.6} ${hh/2}`} fill="none" stroke={c} strokeWidth={1.5} style={{ transition: "stroke 0.5s" }} />
      <circle cx={w} cy={hh/2} r={2} fill={c} />
    </svg>
  );
}

export default App;
