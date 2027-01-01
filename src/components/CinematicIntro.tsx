import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

interface CinematicIntroProps {
  stamp: string;
  title: string;
  subtitle: string;
}

export function CinematicIntro({ stamp, title, subtitle }: CinematicIntroProps) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 1450);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[999] grid place-items-center bg-[#040508]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeOut" } }}
          aria-hidden="true"
        >
          <motion.div
            className="absolute inset-x-0 top-0 h-[50.5%] border-b border-white/10 bg-gradient-to-b from-[#0b0d16] to-[#040508]"
            initial={{ y: 0 }}
            animate={{ y: "-102%" }}
            transition={{ duration: 0.65, delay: 0.78, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-[50.5%] border-t border-white/10 bg-gradient-to-t from-[#0b0d16] to-[#040508]"
            initial={{ y: 0 }}
            animate={{ y: "102%" }}
            transition={{ duration: 0.65, delay: 0.78, ease: [0.76, 0, 0.24, 1] }}
          />

          <motion.div
            className="relative z-10 px-6 text-center"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.94, 1, 1, 1.04] }}
            transition={{ duration: 0.95, times: [0, 0.28, 0.72, 1], ease: "easeInOut" }}
          >
            <div className="mx-auto mb-4 h-[1.5px] w-28 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-white/60">
              {stamp}
            </p>
            <h1 className="mt-2 bg-gradient-to-b from-white to-slate-300 bg-clip-text font-display text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-white/55">{subtitle}</p>
            <div className="mx-auto mt-4 h-[1.5px] w-28 bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
