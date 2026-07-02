import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { CheckCircle, AlertCircle, Info } from "lucide-react";

export interface Toast {
  id: string;
  message: string;
  type?: "success" | "error" | "info";
}

// Global toast state
let listeners: Array<() => void> = [];
let toasts: Toast[] = [];

function emitChange() {
  listeners.forEach((l) => l());
}

export function showToast(message: string, type: Toast["type"] = "success") {
  const id = Math.random().toString(36).slice(2);
  toasts = [...toasts, { id, message, type }];
  emitChange();
  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    emitChange();
  }, 3000);
}

function useToasts(): Toast[] {
  const [, setTick] = useState(0);
  const update = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    listeners.push(update);
    return () => {
      listeners = listeners.filter((l) => l !== update);
    };
  }, [update]);

  return toasts;
}

const icons = {
  success: <CheckCircle className="text-emerald-400 shrink-0" size={18} />,
  error: <AlertCircle className="text-red-400 shrink-0" size={18} />,
  info: <Info className="text-[var(--color-neon-blue)] shrink-0" size={18} />,
};

/** Toast notification container */
export function ToastContainer() {
  const activeToasts = useToasts();

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {activeToasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            className="glass-card rounded-lg px-4 py-3 flex items-center gap-3 min-w-[260px] pointer-events-auto"
          >
            {icons[toast.type ?? "success"]}
            <span className="text-sm text-white/90">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
