import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { CinematicIntro } from "./components/CinematicIntro";
import { LightboxModal } from "./components/LightboxModal";
import { Navbar } from "./components/Navbar";
import { PowerFxCanvas } from "./components/PowerFxCanvas";
import { SectionRenderer } from "./components/SectionRenderer";
import { ThemeDock } from "./components/ThemeDock";
import { portfolioData } from "./data/portfolioData";
import type { GalleryItem, ThemeKey } from "./types/portfolio";

export function App() {
  const visibleSections = useMemo(
    () => portfolioData.sections.filter((s) => s.visible && s.items.length > 0),
    []
  );

  const [activeSectionId, setActiveSectionId] = useState(visibleSections[0]?.id || "hero");
  const [activeThemeKey, setActiveThemeKey] = useState<ThemeKey>(
    visibleSections[0]?.theme || "reactor"
  );
  const [autoScroll, setAutoScroll] = useState(true);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const activeTheme = portfolioData.themes[activeThemeKey] || portfolioData.themes.reactor;

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  // Apply live theme CSS variables across entire app
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent-from", activeTheme.from);
    root.style.setProperty("--accent-to", activeTheme.to);
    root.style.setProperty("--accent-mid", activeTheme.mid);
    root.style.setProperty("--accent-glow", activeTheme.glow);
  }, [activeTheme]);

  // Document title from data
  useEffect(() => {
    document.title = portfolioData.meta.siteTitle;
  }, []);

  // Scroll-spy for nav pill & auto-shifting multiverse themes
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          setActiveSectionId(id);
          if (autoScroll) {
            const matched = visibleSections.find((s) => s.id === id);
            if (matched) setActiveThemeKey(matched.theme);
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0.01 }
    );

    visibleSections.forEach((sec) => {
      const node = document.getElementById(sec.id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [visibleSections, autoScroll]);

  const handleManualTheme = (key: ThemeKey) => {
    setAutoScroll(false);
    setActiveThemeKey(key);
  };

  return (
    <div className="relative min-h-screen bg-[#05060a] text-[#f5f5f7]">
      {/* Animated multiverse aurora mesh backdrop */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="aurora-a absolute -left-[12vw] -top-[14vw] h-[52vw] w-[52vw] rounded-full opacity-35 blur-[110px] transition-colors duration-1000"
          style={{ background: "radial-gradient(circle, var(--accent-from), transparent 70%)" }}
        />
        <div
          className="aurora-b absolute -right-[12vw] top-[28vh] h-[46vw] w-[46vw] rounded-full opacity-30 blur-[110px] transition-colors duration-1000"
          style={{ background: "radial-gradient(circle, var(--accent-to), transparent 70%)" }}
        />
        <div
          className="aurora-c absolute -bottom-[16vw] left-[28vw] h-[42vw] w-[42vw] rounded-full opacity-22 blur-[110px] transition-colors duration-1000"
          style={{ background: "radial-gradient(circle, var(--accent-mid), transparent 70%)" }}
        />
      </div>

      {/* Live 60fps multi-mode Canvas power FX */}
      <PowerFxCanvas theme={activeTheme} />

      {/* Cinematic shutter intro */}
      <CinematicIntro
        stamp={portfolioData.meta.introStamp}
        title={portfolioData.meta.introTitle}
        subtitle={portfolioData.meta.introSubtitle}
      />

      {/* Spring scroll progress hairline */}
      <div className="fixed inset-x-0 top-0 z-[140] h-[2.5px] bg-white/5" aria-hidden="true">
        <motion.div
          className="h-full origin-left"
          style={{
            scaleX,
            background: "linear-gradient(90deg, var(--accent-from), var(--accent-mid), var(--accent-to))",
            boxShadow: "0 0 14px var(--accent-glow)",
          }}
        />
      </div>

      {/* macOS frosted sticky header */}
      <Navbar
        brandName={portfolioData.meta.brandName}
        brandInitials={portfolioData.meta.brandInitials}
        sections={visibleSections}
        activeId={activeSectionId}
      />

      {/* All dynamic sections */}
      <main className="relative z-10">
        {visibleSections.map((sec) => (
          <SectionRenderer
            key={sec.id}
            section={sec}
            theme={activeTheme}
            defaultShowMore={portfolioData.meta.defaultShowMoreCount}
            onOpenGallery={setLightboxItem}
          />
        ))}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.06] bg-[#040508]/90 px-5 pb-20 pt-8">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-4 text-xs text-[#737b90]">
          <p>
            © {new Date().getFullYear()} {portfolioData.meta.copyrightName} —{" "}
            {portfolioData.meta.footerTagline}
          </p>
          <a
            href="#hero"
            className="rounded-full border border-white/14 bg-white/[0.04] px-3.5 py-1.5 text-[#a5acc0] transition hover:border-white/30 hover:text-white"
          >
            Back to Top ↑
          </a>
        </div>
      </footer>

      {/* Interactive 6-Gem & 13-Theme Power Dock */}
      <ThemeDock
        themes={portfolioData.themes}
        gemKeys={portfolioData.gemKeys}
        activeKey={activeThemeKey}
        autoScroll={autoScroll}
        onSelectTheme={handleManualTheme}
        onToggleAuto={() => setAutoScroll((v) => !v)}
      />

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
export default App;
