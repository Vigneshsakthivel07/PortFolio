import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { PortfolioSection } from "../types/portfolio";

interface NavbarProps {
  brandName: string;
  brandInitials: string;
  sections: PortfolioSection[];
  activeId: string;
}

export function Navbar({ brandName, brandInitials, sections, activeId }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-[2px] z-[100] h-16 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/12 bg-[#05060a]/82 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-white/6 bg-[#05060a]/45 backdrop-blur-lg"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between gap-4 px-5">
        <a href="#hero" className="flex shrink-0 items-center gap-2.5">
          <span
            className="grid h-8 w-8 place-items-center rounded-lg border text-xs font-bold text-white transition-all duration-500"
            style={{
              borderColor: "color-mix(in srgb, var(--accent-to) 55%, rgba(255,255,255,0.2))",
              background:
                "linear-gradient(135deg, color-mix(in srgb, var(--accent-from) 45%, rgba(255,255,255,0.1)), rgba(255,255,255,0.03))",
              boxShadow: "0 0 22px var(--accent-glow)",
            }}
          >
            {brandInitials}
          </span>
          <span className="whitespace-nowrap font-display text-[15px] font-semibold tracking-tight text-white">
            {brandName}
          </span>
        </a>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
          {sections.map((sec) => {
            const active = sec.id === activeId;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  active ? "text-white" : "text-[#a5acc0] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full"
                    style={{
                      background: "color-mix(in srgb, var(--accent-from) 28%, rgba(255,255,255,0.08))",
                      boxShadow: "inset 0 0 0 1px color-mix(in srgb, var(--accent-to) 52%, rgba(255,255,255,0.16))",
                    }}
                  />
                )}
                {sec.navLabel || sec.title || sec.id}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="border-b border-white/12 bg-[#05060a]/96 px-5 pb-5 pt-3 backdrop-blur-2xl lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                    sec.id === activeId
                      ? "bg-white/10 text-white"
                      : "text-[#a5acc0] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {sec.navLabel || sec.title || sec.id}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
