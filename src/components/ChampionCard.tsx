import { motion } from "framer-motion";
import type { Team } from "@/types";
import { getFlagUrl } from "@/lib/utils";
import confetti from "canvas-confetti";
import { useEffect, useRef } from "react";

interface ChampionCardProps {
  champion: Team | null;
}

/**
 * Displays the champion team with celebration effects.
 */
export function ChampionCard({ champion }: ChampionCardProps) {
  const hasFired = useRef(false);

  useEffect(() => {
    if (champion && !hasFired.current) {
      hasFired.current = true;

      // Fire confetti from both sides
      const duration = 3000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min;
      }

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 50 * (timeLeft / duration);

        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ["#00b4ff", "#d4af37", "#ffffff", "#00ff88"],
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ["#00b4ff", "#d4af37", "#ffffff", "#00ff88"],
        });
      }, 250);

      return () => clearInterval(interval);
    }
    if (!champion) {
      hasFired.current = false;
    }
  }, [champion]);

  if (!champion) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.3 }}
      className="flex flex-col items-center gap-3 py-6"
    >
      <motion.div
        animate={{
          boxShadow: [
            "0 0 20px rgba(212,175,55,0.3)",
            "0 0 50px rgba(212,175,55,0.6)",
            "0 0 20px rgba(212,175,55,0.3)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
        className="p-[3px] rounded-2xl bg-gradient-to-r from-[var(--color-gold)] via-[var(--color-gold-light)] to-[var(--color-gold)]"
      >
        <div className="glass-card rounded-2xl px-8 py-5 flex flex-col items-center gap-3">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <img
              src={getFlagUrl(champion.code)}
              alt={champion.name}
              className="w-16 h-12 object-cover rounded-[3px] shadow-lg"
            />
          </motion.div>
          <div className="text-center">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)] font-semibold mb-1">
              World Champion 2026
            </p>
            <h3 className="font-[family-name:var(--font-title)] text-3xl tracking-wider text-white">
              {champion.name}
            </h3>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
