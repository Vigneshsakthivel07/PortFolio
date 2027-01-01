import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Play,
  Send,
  Trophy,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type {
  BadgeItem,
  CardItem,
  ContactItem,
  GalleryItem,
  HeroItem,
  IconName,
  PortfolioSection,
  ProfileLinkItem,
  TextItem,
  ThemePreset,
  TimelineItem,
} from "../types/portfolio";
import { HeroSilhouette } from "./HeroSilhouettes";
import { PowerSymbol } from "./PowerSymbols";
import { TiltMetalCard } from "./TiltMetalCard";

const isExternal = (url: string) => /^https?:\/\//i.test(url) || url.endsWith(".pdf");

function renderIcon(name?: IconName, className = "h-4 w-4") {
  switch (name) {
    case "github": return <Github className={className} />;
    case "linkedin": return <Linkedin className={className} />;
    case "code": return <Code2 className={className} />;
    case "trophy": return <Trophy className={className} />;
    case "mail": return <Mail className={className} />;
    case "phone": return <Phone className={className} />;
    case "mapPin": return <MapPin className={className} />;
    case "download": return <Download className={className} />;
    case "arrowDown": return <ArrowDown className={className} />;
    case "play": return <Play className={className} />;
    default: return <ExternalLink className={className} />;
  }
}

function TagsRow({ tags }: { tags?: string[] }) {
  const valid = (tags || []).filter((t) => t?.trim());
  if (!valid.length) return null;
  return (
    <div className="mt-4 flex flex-wrap gap-1.5">
      {valid.map((t) => (
        <span
          key={t}
          className="rounded-md border px-2.5 py-0.5 font-mono text-[11px] text-white/88"
          style={{
            background: "rgba(255,255,255,0.045)",
            borderColor: "color-mix(in srgb, var(--accent-to) 28%, rgba(255,255,255,0.1))",
          }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function HeroSection({ section, theme }: { section: PortfolioSection; theme: ThemePreset }) {
  const item = section.items[0] as HeroItem | undefined;
  const wrapRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end start"],
  });
  const silY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  if (!item) return null;

  return (
    <section
      ref={wrapRef}
      id={section.id}
      className="relative flex min-h-screen items-center overflow-hidden border-b border-white/[0.06] px-5 pb-20 pt-28"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1160px] items-center gap-12 lg:grid-cols-[1.24fr_0.76fr]">
        <motion.div
          style={{ y: copyY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {item.kicker && (
            <p
              className="mb-3 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]"
              style={{ color: "color-mix(in srgb, var(--accent-to) 86%, #fff)" }}
            >
              <span
                className="h-[1.5px] w-6"
                style={{ background: "linear-gradient(90deg, var(--accent-from), var(--accent-to))" }}
              />
              {item.kicker}
            </p>
          )}
          <h1
            className="bg-clip-text font-display text-[clamp(2.85rem,6.4vw,5rem)] font-bold leading-[1.02] tracking-[-0.04em] text-transparent"
            style={{
              backgroundImage: "linear-gradient(180deg, #fff 16%, color-mix(in srgb, var(--accent-to) 32%, #cbd5e1) 100%)",
            }}
          >
            {item.name}
          </h1>
          {item.role && (
            <p
              className="mt-2.5 bg-clip-text font-display text-[clamp(1.08rem,2.2vw,1.38rem)] font-medium text-transparent"
              style={{ backgroundImage: "linear-gradient(90deg, #fff, var(--accent-to))" }}
            >
              {item.role}
            </p>
          )}
          {item.location && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-[#a5acc0]">
              <MapPin className="h-4 w-4" style={{ color: "var(--accent-to)" }} />
              {item.location}
            </p>
          )}
          {item.summary && (
            <p className="mt-4 max-w-[54ch] text-[16px] leading-relaxed text-[#a5acc0]">
              {item.summary}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-3.5">
            {item.primaryAction?.url && (
              <a
                href={item.primaryAction.url}
                target={isExternal(item.primaryAction.url) ? "_blank" : undefined}
                rel={isExternal(item.primaryAction.url) ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(120deg, var(--accent-from), var(--accent-to))",
                  boxShadow: "0 12px 32px var(--accent-glow), inset 0 1px 0 rgba(255,255,255,0.28)",
                }}
              >
                {renderIcon(item.primaryAction.icon)}
                {item.primaryAction.label}
              </a>
            )}
            {item.secondaryAction?.url && (
              <a
                href={item.secondaryAction.url}
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.06] px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.11]"
              >
                {renderIcon(item.secondaryAction.icon)}
                {item.secondaryAction.label}
              </a>
            )}
          </div>

          {item.quickLinks && item.quickLinks.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {item.quickLinks.map((lnk) => (
                <a
                  key={lnk.label}
                  href={lnk.url}
                  target={isExternal(lnk.url) ? "_blank" : undefined}
                  rel={isExternal(lnk.url) ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.045] px-3.5 py-1.5 text-xs font-medium text-[#a5acc0] transition-all hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.09] hover:text-white"
                >
                  <span style={{ color: "var(--accent-to)" }}>{renderIcon(lnk.icon, "h-3.5 w-3.5")}</span>
                  {lnk.label}
                </a>
              ))}
            </div>
          )}
        </motion.div>

        {/* Displate-inspired Framed Metal Poster with Rotating Power Symbol + Anonymous Male Silhouette */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 26 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[390px] lg:mx-0 lg:ml-auto"
        >
          <TiltMetalCard className="p-3">
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-white/12"
              style={{
                background:
                  "radial-gradient(ellipse 75% 60% at 50% 34%, color-mix(in srgb, var(--accent-from) 48%, transparent), transparent 68%), radial-gradient(ellipse 65% 45% at 50% 88%, color-mix(in srgb, var(--accent-to) 28%, transparent), transparent 72%), linear-gradient(180deg, #100c18 0%, #07080e 58%, #040509 100%)",
              }}
            >
              {/* Rotating original power emblem */}
              <div className="symbol-spin pointer-events-none absolute left-1/2 top-[6%] w-[80%] -translate-x-1/2 opacity-60">
                <PowerSymbol type={theme.symbol} from={theme.from} to={theme.to} className="h-full w-full" />
              </div>

              {/* Anonymous male hero silhouette with scroll parallax */}
              <motion.div
                style={{ y: silY }}
                className="pointer-events-none absolute inset-x-0 bottom-0 top-[6%] z-10 flex items-end justify-center"
              >
                <HeroSilhouette
                  type={section.silhouette || "sentinel"}
                  from={theme.from}
                  to={theme.to}
                  className="h-[96%] w-[96%]"
                />
              </motion.div>

              {/* Anamorphic light sweep */}
              <div
                className="metal-sweep pointer-events-none absolute inset-y-0 left-0 z-20 w-[45%] bg-gradient-to-r from-transparent via-white/12 to-transparent"
                aria-hidden="true"
              />

              {/* Frosted metrics bar */}
              {item.highlights && item.highlights.length > 0 && (
                <div className="absolute inset-x-3 bottom-3 z-30 grid grid-cols-3 gap-2 rounded-xl border border-white/14 bg-[#05060a]/80 p-3 backdrop-blur-xl">
                  {item.highlights.map((h) => (
                    <div key={h.label} className="text-center">
                      <span className="block font-display text-base font-bold text-white">{h.value}</span>
                      <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-[#a5acc0]">
                        {h.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </TiltMetalCard>
        </motion.div>
      </div>
    </section>
  );
}

function CardsGrid({ section, defaultShowMore }: { section: PortfolioSection; defaultShowMore: number }) {
  const valid = (section.items as CardItem[]).filter((i) => i.title || i.description);
  const enableFilters = section.layoutOptions?.enableFilters !== false;
  const initialCount = section.layoutOptions?.initialCount || defaultShowMore;
  const allTags = useMemo(() => {
    const s = new Set<string>();
    valid.forEach((i) => (i.tags || []).forEach((t) => t.trim() && s.add(t.trim())));
    return Array.from(s);
  }, [valid]);

  const [activeTag, setActiveTag] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const filtered = valid.filter((c) => activeTag === "All" || (c.tags || []).includes(activeTag));
  const shown = expanded ? filtered : filtered.slice(0, initialCount);

  return (
    <div>
      {enableFilters && allTags.length > 1 && (
        <div className="mb-7 flex flex-wrap gap-2">
          {["All", ...allTags].map((tag) => {
            const active = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setActiveTag(tag);
                  setExpanded(false);
                }}
                className={`relative cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-transparent text-white"
                    : "border-white/12 bg-white/[0.035] text-[#a5acc0] hover:border-white/25 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`filter-${section.id}`}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full"
                    style={{
                      background: "linear-gradient(120deg, var(--accent-from), var(--accent-to))",
                      boxShadow: "0 6px 18px var(--accent-glow)",
                    }}
                  />
                )}
                {tag}
              </button>
            );
          })}
        </div>
      )}

      <div
        className={`grid gap-5 ${
          section.layoutOptions?.columns === 2
            ? "grid-cols-1 md:grid-cols-2"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {shown.map((item, idx) => (
          <motion.div
            key={`${item.title}-${idx}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.48, delay: Math.min(idx * 0.05, 0.25) }}
          >
            <TiltMetalCard className="h-full p-6">
              <div className="flex h-full flex-col">
                {(item.date || item.highlight) && (
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#737b90]">{item.date || ""}</span>
                    {item.highlight && (
                      <span
                        className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                        style={{
                          color: "color-mix(in srgb, var(--accent-to) 86%, #fff)",
                          background: "color-mix(in srgb, var(--accent-from) 20%, transparent)",
                          borderColor: "color-mix(in srgb, var(--accent-to) 36%, transparent)",
                        }}
                      >
                        {item.highlight}
                      </span>
                    )}
                  </div>
                )}
                <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="mt-1 text-xs font-medium" style={{ color: "color-mix(in srgb, var(--accent-to) 86%, #fff)" }}>
                    {item.subtitle}
                  </p>
                )}
                {item.description && (
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#a5acc0]">
                    {item.description}
                  </p>
                )}
                <TagsRow tags={item.tags} />
                {item.links && item.links.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/8 pt-4">
                    {item.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.url}
                        target={isExternal(l.url) ? "_blank" : undefined}
                        rel={isExternal(l.url) ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.055] px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-white/35 hover:bg-white/12"
                      >
                        {renderIcon(l.icon, "h-3.5 w-3.5")}
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </TiltMetalCard>
          </motion.div>
        ))}
      </div>

      {filtered.length > initialCount && (
        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="rounded-full border border-white/16 bg-white/[0.05] px-5 py-2 text-xs font-medium text-white transition hover:bg-white/10"
          >
            {expanded ? "Show Less" : `Show More (${filtered.length - initialCount} more)`}
          </button>
        </div>
      )}
    </div>
  );
}

function ContactSectionBody({ item }: { item: ContactItem }) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const copyEmail = () => {
    if (!item.email) return;
    navigator.clipboard?.writeText(item.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item.email) return;
    const subj = encodeURIComponent(subject.trim() || `Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`Hi,\n\n${message.trim()}\n\n— ${name.trim()}`);
    window.location.href = `mailto:${item.email}?subject=${subj}&body=${body}`;
    setStatus("Opening your email client...");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <TiltMetalCard className="p-7">
        <div className="space-y-3.5">
          {item.email && (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/9 bg-white/[0.04] p-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <Mail className="h-4.5 w-4.5 shrink-0" style={{ color: "var(--accent-to)" }} />
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-[#737b90]">
                    Email
                  </span>
                  <a href={`mailto:${item.email}`} className="block truncate text-sm font-medium text-white">
                    {item.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="shrink-0 rounded-full border border-white/16 bg-white/5 px-3 py-1 text-[11px] font-medium text-white hover:bg-white/12"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          )}
          {item.phone && (
            <div className="flex items-center gap-3 rounded-xl border border-white/9 bg-white/[0.04] p-3.5">
              <Phone className="h-4.5 w-4.5 shrink-0" style={{ color: "var(--accent-to)" }} />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#737b90]">
                  Phone
                </span>
                <a href={`tel:${item.phone.replace(/\s+/g, "")}`} className="text-sm font-medium text-white">
                  {item.phone}
                </a>
              </div>
            </div>
          )}
          {item.location && (
            <div className="flex items-center gap-3 rounded-xl border border-white/9 bg-white/[0.04] p-3.5">
              <MapPin className="h-4.5 w-4.5 shrink-0" style={{ color: "var(--accent-to)" }} />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#737b90]">
                  Location
                </span>
                <span className="text-sm font-medium text-white">{item.location}</span>
              </div>
            </div>
          )}
        </div>
        {item.availabilityNote && <p className="mt-4 text-sm text-[#a5acc0]">{item.availabilityNote}</p>}
      </TiltMetalCard>

      {item.email && (
        <TiltMetalCard className="p-7">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="c-name" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#a5acc0]">
                Name
              </label>
              <input
                id="c-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-white/14 bg-[#05060a]/75 px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/40"
              />
            </div>
            <div>
              <label htmlFor="c-subj" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#a5acc0]">
                Subject
              </label>
              <input
                id="c-subj"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Role / Collaboration inquiry"
                className="w-full rounded-xl border border-white/14 bg-[#05060a]/75 px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/40"
              />
            </div>
            <div>
              <label htmlFor="c-msg" className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#a5acc0]">
                Message
              </label>
              <textarea
                id="c-msg"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a short message..."
                className="w-full rounded-xl border border-white/14 bg-[#05060a]/75 px-3.5 py-2.5 text-sm text-white outline-none focus:border-white/40"
              />
            </div>
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white"
              style={{
                background: "linear-gradient(120deg, var(--accent-from), var(--accent-to))",
                boxShadow: "0 10px 26px var(--accent-glow)",
              }}
            >
              <Send className="h-4 w-4" />
              Send Message
            </button>
            {status && <p className="text-xs text-[#a5acc0]">{status}</p>}
          </form>
        </TiltMetalCard>
      )}
    </div>
  );
}

interface SectionRendererProps {
  section: PortfolioSection;
  theme: ThemePreset;
  defaultShowMore: number;
  onOpenGallery: (item: GalleryItem) => void;
}

export function SectionRenderer({
  section,
  theme,
  defaultShowMore,
  onOpenGallery,
}: SectionRendererProps) {
  if (section.type === "hero") {
    return <HeroSection section={section} theme={theme} />;
  }

  return (
    <section
      id={section.id}
      className="relative overflow-hidden border-b border-white/[0.055] px-5 py-24"
    >
      {/* Decorative rotating power symbol */}
      <div className="pointer-events-none absolute right-[2vw] top-1/2 z-0 w-[min(360px,42vw)] -translate-y-1/2 opacity-[0.22]">
        <div className="symbol-spin">
          <PowerSymbol type={theme.symbol} from={theme.from} to={theme.to} className="h-full w-full" />
        </div>
      </div>

      {/* Anonymous male hero silhouette */}
      {section.silhouette && section.silhouette !== "none" && (
        <div
          className="pointer-events-none absolute bottom-0 right-0 z-0 h-full max-h-[480px] w-[min(370px,42vw)] opacity-[0.3]"
          style={{
            maskImage: "linear-gradient(180deg, transparent 0%, black 26%, black 76%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(180deg, transparent 0%, black 26%, black 76%, transparent 100%)",
          }}
        >
          <HeroSilhouette type={section.silhouette} from={theme.from} to={theme.to} className="h-full w-full" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1160px]">
        <motion.div
          className="mb-11 max-w-[680px]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55 }}
        >
          {section.kicker && (
            <p
              className="mb-2.5 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]"
              style={{ color: "color-mix(in srgb, var(--accent-to) 86%, #fff)" }}
            >
              <span
                className="h-[1.5px] w-5"
                style={{ background: "linear-gradient(90deg, var(--accent-from), var(--accent-to))" }}
              />
              {section.kicker}
            </p>
          )}
          {section.title && (
            <h2 className="font-display text-[clamp(2rem,4.2vw,3.1rem)] font-bold tracking-[-0.03em] text-white">
              {section.title}
            </h2>
          )}
          {section.subtitle && <p className="mt-2.5 text-base text-[#a5acc0]">{section.subtitle}</p>}
        </motion.div>

        {section.type === "text" && (
          <div className="grid gap-5">
            {(section.items as TextItem[]).map((item, idx) => (
              <TiltMetalCard key={idx} className="p-8">
                {item.heading && (
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                    {item.heading}
                  </h3>
                )}
                {item.body && <p className="mt-3 max-w-[72ch] text-[16px] leading-relaxed text-[#f5f5f7]">{item.body}</p>}
                <TagsRow tags={item.tags} />
                {item.meta && item.meta.length > 0 && (
                  <div className="mt-6 grid gap-4 border-t border-white/8 pt-5 sm:grid-cols-3">
                    {item.meta.map((m) => (
                      <div key={m.label}>
                        <span className="block font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--accent-to)" }}>
                          {m.label}
                        </span>
                        <span className="mt-1 block text-sm font-medium text-white">{m.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </TiltMetalCard>
            ))}
          </div>
        )}

        {section.type === "timeline" && (
          <div className="relative space-y-5 pl-8">
            <span
              className="absolute bottom-3 left-[7px] top-3 w-[1.5px]"
              style={{ background: "linear-gradient(180deg, var(--accent-from), var(--accent-to), transparent)" }}
              aria-hidden="true"
            />
            {(section.items as TimelineItem[]).map((item, idx) => (
              <motion.div
                key={`${item.title}-${idx}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="relative"
              >
                <span
                  className="absolute -left-8 top-7 h-3.5 w-3.5 rounded-full border-2 bg-[#05060a]"
                  style={{ borderColor: "var(--accent-to)", boxShadow: "0 0 14px var(--accent-glow)" }}
                  aria-hidden="true"
                />
                <TiltMetalCard className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                      {item.organization && (
                        <p className="mt-1 text-sm font-medium" style={{ color: "color-mix(in srgb, var(--accent-to) 86%, #fff)" }}>
                          {item.organization}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.period && (
                        <span className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1 font-mono text-[11px] text-[#a5acc0]">
                          {item.period}
                        </span>
                      )}
                      {item.badge && (
                        <span
                          className="rounded-full border px-3 py-1 font-mono text-[11px] text-white"
                          style={{
                            background: "color-mix(in srgb, var(--accent-from) 26%, rgba(255,255,255,0.05))",
                            borderColor: "color-mix(in srgb, var(--accent-to) 48%, transparent)",
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </div>
                  {item.description && <p className="mt-3 text-sm text-[#a5acc0]">{item.description}</p>}
                  <TagsRow tags={item.tags} />
                </TiltMetalCard>
              </motion.div>
            ))}
          </div>
        )}

        {section.type === "cards" && (
          <CardsGrid section={section} defaultShowMore={defaultShowMore} />
        )}

        {section.type === "badges" && (() => {
          const items = section.items as BadgeItem[];
          const hasCats = items.some((i) => i.category);
          if (!hasCats) {
            return (
              <TiltMetalCard className="p-6">
                <div className="flex flex-wrap gap-2.5">
                  {items.map((b) => (
                    <span
                      key={b.label}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.045] px-3.5 py-2 text-sm font-medium text-white"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: "linear-gradient(135deg, var(--accent-from), var(--accent-to))" }}
                      />
                      {b.label}
                      {b.value && (
                        <span className="border-l border-white/12 pl-2 font-mono text-[11px] text-[#a5acc0]">
                          {b.value}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </TiltMetalCard>
            );
          }

          const groups = new Map<string, BadgeItem[]>();
          items.forEach((b) => {
            const k = b.category || "More";
            groups.set(k, [...(groups.get(k) || []), b]);
          });

          return (
            <div className="grid gap-4">
              {Array.from(groups.entries()).map(([cat, list]) => (
                <TiltMetalCard key={cat} className="p-6">
                  <h3
                    className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.12em]"
                    style={{ color: "color-mix(in srgb, var(--accent-to) 88%, #fff)" }}
                  >
                    {cat}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {list.map((b) => (
                      <span
                        key={b.label}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.045] px-3.5 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-white/25"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: "linear-gradient(135deg, var(--accent-from), var(--accent-to))" }}
                        />
                        {b.label}
                        {b.value && (
                          <span className="border-l border-white/12 pl-2 font-mono text-[11px] text-[#a5acc0]">
                            {b.value}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </TiltMetalCard>
              ))}
            </div>
          );
        })()}

        {section.type === "gallery" && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(section.items as GalleryItem[]).map((item, idx) => (
              <button
                key={`${item.title}-${idx}`}
                type="button"
                onClick={() => onOpenGallery(item)}
                className="metal-glass overflow-hidden rounded-2xl text-left transition hover:-translate-y-1"
              >
                <div className="grid aspect-[16/10] place-items-center bg-white/[0.04]">
                  {item.image ? (
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                  ) : (
                    renderIcon(item.isVideo ? "play" : "external", "h-8 w-8 text-white/60")
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base font-semibold text-white">{item.title}</h3>
                  {item.caption && <p className="mt-1 text-xs text-[#a5acc0]">{item.caption}</p>}
                  <TagsRow tags={item.tags} />
                </div>
              </button>
            ))}
          </div>
        )}

        {section.type === "links" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(section.items as ProfileLinkItem[]).map((item) => (
              <a
                key={item.label}
                href={item.url}
                target={isExternal(item.url) ? "_blank" : undefined}
                rel={isExternal(item.url) ? "noopener noreferrer" : undefined}
              >
                <TiltMetalCard className="p-4">
                  <div className="flex items-center gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/[0.05] text-white">
                      {renderIcon(item.icon, "h-5 w-5")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{item.label}</span>
                        {item.badge && (
                          <span
                            className="rounded-full border px-2 py-0.5 font-mono text-[10px]"
                            style={{
                              color: "color-mix(in srgb, var(--accent-to) 88%, #fff)",
                              background: "color-mix(in srgb, var(--accent-from) 20%, transparent)",
                              borderColor: "color-mix(in srgb, var(--accent-to) 38%, transparent)",
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                      {item.handle && (
                        <span className="block truncate text-xs text-[#a5acc0]">{item.handle}</span>
                      )}
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#737b90]" />
                  </div>
                </TiltMetalCard>
              </a>
            ))}
          </div>
        )}

        {section.type === "contact" && section.items[0] && (
          <ContactSectionBody item={section.items[0] as ContactItem} />
        )}
      </div>
    </section>
  );
}
