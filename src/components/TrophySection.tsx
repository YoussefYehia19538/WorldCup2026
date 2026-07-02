import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

/**
 * Trophy display section with glow effects.
 */
export function TrophySection() {
  return (
    <div className="flex flex-col items-center gap-4 py-8 relative">
      {/* Spotlight behind trophy */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[var(--color-gold)]/[0.06] blur-[80px] animate-spotlight pointer-events-none" />

      {/* Trophy icon with glow */}
      <motion.div
        className="relative"
        animate={{
          filter: [
            "drop-shadow(0 0 20px rgba(212,175,55,0.3))",
            "drop-shadow(0 0 40px rgba(212,175,55,0.6))",
            "drop-shadow(0 0 20px rgba(212,175,55,0.3))",
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <div className="w-32 h-40 flex items-center justify-center relative">
          {/* Trophy SVG */}
          <svg viewBox="0 0 100 120" className="w-full h-full">
            {/* Cup body */}
            <defs>
              <linearGradient id="trophyGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#d4af37" />
                <stop offset="30%" stopColor="#f0d060" />
                <stop offset="50%" stopColor="#d4af37" />
                <stop offset="70%" stopColor="#f0d060" />
                <stop offset="100%" stopColor="#d4af37" />
              </linearGradient>
              <linearGradient id="trophyDark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#b8941e" />
                <stop offset="100%" stopColor="#8b6914" />
              </linearGradient>
            </defs>
            {/* Cup rim */}
            <ellipse cx="50" cy="18" rx="35" ry="8" fill="url(#trophyGold)" stroke="#b8941e" strokeWidth="1" />
            {/* Cup body */}
            <path
              d="M 15 18 Q 15 65 50 80 Q 85 65 85 18 Z"
              fill="url(#trophyGold)"
              stroke="#b8941e"
              strokeWidth="0.5"
            />
            {/* Left handle */}
            <path
              d="M 15 25 Q -5 25 -5 45 Q -5 65 20 65"
              fill="none"
              stroke="url(#trophyGold)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Right handle */}
            <path
              d="M 85 25 Q 105 25 105 45 Q 105 65 80 65"
              fill="none"
              stroke="url(#trophyGold)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Stem */}
            <rect x="44" y="80" width="12" height="15" rx="2" fill="url(#trophyDark)" />
            {/* Base */}
            <rect x="30" y="95" width="40" height="6" rx="3" fill="url(#trophyGold)" stroke="#b8941e" strokeWidth="0.5" />
            <rect x="25" y="101" width="50" height="10" rx="4" fill="url(#trophyGold)" stroke="#b8941e" strokeWidth="0.5" />
            {/* Highlight */}
            <ellipse cx="40" cy="45" rx="8" ry="15" fill="white" opacity="0.15" />
          </svg>
        </div>
      </motion.div>

      {/* Title */}
      <div className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-[family-name:var(--font-title)] text-5xl md:text-7xl lg:text-8xl tracking-wider text-white leading-none"
          style={{
            textShadow: "0 0 40px rgba(0,180,255,0.3), 0 0 80px rgba(0,180,255,0.1)",
          }}
        >
          FIFA WORLD CUP
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-[family-name:var(--font-title)] text-2xl md:text-3xl tracking-[0.3em] text-[var(--color-gold)] mt-1"
        >
          2026
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-sm md:text-base text-[var(--color-text-secondary)] mt-3 tracking-[0.15em] uppercase"
        >
          Knockout Stage Predictor
        </motion.p>
      </div>
    </div>
  );
}
