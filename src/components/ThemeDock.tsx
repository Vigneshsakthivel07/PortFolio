import { AnimatePresence, motion } from "framer-motion";
import { ChevronUp, Sparkles } from "lucide-react";
import { useState } from "react";
import type { ThemeKey, ThemePreset } from "../types/portfolio";

interface ThemeDockProps {
  themes: Record<ThemeKey, ThemePreset>;
  gemKeys: ThemeKey[];
  activeKey: ThemeKey;
  autoScroll: boolean;
  onSelectTheme: (key: ThemeKey) => void;
  onToggleAuto: () => void;
}

export function ThemeDock({
  themes,
  gemKeys,
  activeKey,
  autoScroll,
  onSelectTheme,
  onToggleAuto,
}: ThemeDockProps) {
  const [open, setOpen] = useState(false);
  const active = themes[activeKey];

  return (
    <aside
      className="fixed bottom-4 right-4 z-[120] flex flex-col items-end gap-2.5"
      aria-label="Theme and power effect switcher"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="w-[min(336px,90vw)] rounded-2xl border border-white/14 bg-[#070911]/92 p-4 shadow-2xl backdrop-blur-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/70">
                <Sparkles className="h-3.5 w-3.5" style={{ color: active.to }} />
                Power Themes &amp; Gems ({Object.keys(themes).length})
              </span>
              <button
                type="button"
                onClick={onToggleAuto}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-all ${
                  autoScroll
                    ? "text-white shadow-sm"
                    : "border border-white/15 bg-white/5 text-white/60 hover:text-white"
                }`}
                style={
                  autoScroll
                    ? { background: `linear-gradient(120deg, ${active.from}, ${active.to})` }
                    : undefined
                }
              >
                Auto-Scroll
              </button>
            </div>

            <div className="grid max-h-[270px] grid-cols-2 gap-1.5 overflow-y-auto pr-0.5">
              {(Object.values(themes) as ThemePreset[]).map((t) => {
                const isSelected = t.key === activeKey;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => onSelectTheme(t.key)}
                    className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-xs font-medium transition-all ${
                      isSelected
                        ? "border-white/35 bg-white/12 text-white"
                        : "border-white/8 bg-white/[0.03] text-white/75 hover:border-white/20 hover:bg-white/[0.07]"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/30"
                      style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}
                    />
                    <span className="truncate">{t.name}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="flex items-center gap-2.5 rounded-full border border-white/15 bg-[#070911]/82 py-2 pl-3 pr-2 backdrop-blur-2xl"
        style={{ boxShadow: "0 14px 40px rgba(0,0,0,0.65), 0 0 24px var(--accent-glow)" }}
      >
        <div className="flex items-center gap-1.5">
          {gemKeys.map((key) => {
            const t = themes[key];
            const isSelected = key === activeKey;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectTheme(key)}
                title={t.name}
                aria-label={`Switch to ${t.name}`}
                className={`h-[18px] w-[18px] cursor-pointer rounded-full border transition-transform duration-200 ${
                  isSelected ? "scale-125 border-white" : "border-white/35 hover:scale-115"
                }`}
                style={{
                  background: `radial-gradient(circle at 35% 30%, #fff, ${t.to} 38%, ${t.from})`,
                  boxShadow: isSelected ? `0 0 14px ${t.to}` : undefined,
                }}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/6 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/12"
          aria-expanded={open}
        >
          <span className="hidden sm:inline">{active.name}</span>
          <ChevronUp
            className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
    </aside>
  );
}
