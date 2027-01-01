/**
 * ============================================================================
 *  DYNAMIC PORTFOLIO ENGINE  —  script.js
 * ============================================================================
 *  Reads window.PORTFOLIO_DATA from content.js and dynamically builds:
 *  - Navigation bar & scroll-spy
 *  - All 8 reusable section layouts:
 *      hero, text, timeline, cards, badges, gallery, links, contact
 *  - Original inline SVG hero emblems & parallax skyline art
 *  - Tag filters & "Show More" pagination for cards
 *  - Canvas particle sparks, mouse energy trails & click bursts
 *  - Comic click popups, 3D card tilt, lightbox & GSAP ScrollTrigger FX
 * ============================================================================
 */
(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA || !Array.isArray(DATA.sections)) {
    return;
  }

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const HAS_GSAP = typeof window.gsap !== "undefined";
  const HAS_SCROLLTRIGGER = typeof window.ScrollTrigger !== "undefined";

  if (HAS_GSAP && HAS_SCROLLTRIGGER) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  /* --------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  const state = {
    activeTheme: {
      from: "#e63946",
      to: "#ff6b00",
      glow: "rgba(255, 84, 38, 0.42)",
    },
    particles: [],
    sparks: [],
    mouse: { x: -999, y: -999, active: false },
    renderedSections: [],
  };

  /* --------------------------------------------------------------------------
     HELPERS
     ------------------------------------------------------------------------ */
  const isNonEmpty = (value) => {
    if (value === null || value === undefined) return false;
    if (typeof value === "string") return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === "object") return Object.keys(value).length > 0;
    return Boolean(value);
  };

  const escapeAttr = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, val]) => {
      if (val === null || val === undefined || val === false) return;
      if (key === "className") {
        node.className = val;
      } else if (key === "text") {
        node.textContent = val;
      } else if (key === "html") {
        node.innerHTML = val;
      } else if (key === "style" && typeof val === "object") {
        Object.entries(val).forEach(([prop, pVal]) => {
          node.style.setProperty(prop, pVal);
        });
      } else if (key.startsWith("on") && typeof val === "function") {
        node.addEventListener(key.slice(2).toLowerCase(), val);
      } else if (val === true) {
        node.setAttribute(key, "");
      } else {
        node.setAttribute(key, String(val));
      }
    });

    const list = Array.isArray(children) ? children : [children];
    list.forEach((child) => {
      if (child === null || child === undefined || child === false) return;
      if (typeof child === "string" || typeof child === "number") {
        node.appendChild(document.createTextNode(String(child)));
      } else {
        node.appendChild(child);
      }
    });

    return node;
  }

  function isExternalUrl(url) {
    if (!isNonEmpty(url)) return false;
    return /^https?:\/\//i.test(url.trim());
  }

  function getSafeUrl(url) {
    if (!isNonEmpty(url)) return "";
    const trimmed = url.trim();
    if (
      /^https?:\/\//i.test(trimmed) ||
      /^mailto:/i.test(trimmed) ||
      /^tel:/i.test(trimmed) ||
      trimmed.startsWith("#") ||
      trimmed.startsWith("assets/") ||
      trimmed.startsWith("./")
    ) {
      return trimmed;
    }
    return "";
  }

  function buildLinkAttrs(url, extraClass = "") {
    const safe = getSafeUrl(url);
    if (!safe) return null;
    const attrs = { href: safe, className: extraClass };
    if (isExternalUrl(safe) || safe.endsWith(".pdf")) {
      attrs.target = "_blank";
      attrs.rel = "noopener noreferrer";
    }
    return attrs;
  }

  function resolveTheme(theme) {
    const presets = DATA.themePresets || {};
    const fallback = presets.crimson || {
      from: "#e63946",
      to: "#ff6b00",
      glow: "rgba(255, 84, 38, 0.42)",
    };

    if (!theme) return fallback;
    if (typeof theme === "string") {
      return presets[theme] || fallback;
    }
    if (typeof theme === "object") {
      const base = presets[theme.preset] || fallback;
      const from = theme.from || base.from;
      const to = theme.to || base.to;
      return {
        from,
        to,
        glow: theme.glow || `${from}66`,
      };
    }
    return fallback;
  }

  function setRootTheme(theme) {
    state.activeTheme = theme;
    const root = document.documentElement;
    root.style.setProperty("--accent-from", theme.from);
    root.style.setProperty("--accent-to", theme.to);
    root.style.setProperty("--accent-glow", theme.glow);
  }

  /* --------------------------------------------------------------------------
     ORIGINAL INLINE SVG ICONS & HERO EMBLEMS
     (Zero Marvel logos or copyrighted characters — 100% original geometry)
     ------------------------------------------------------------------------ */
  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.38-3.37-1.38-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a2.01 2.01 0 1 0 0 4.02 2.01 2.01 0 0 0 0-4.02ZM20.44 13.02c0-3.21-1.71-4.7-4-4.7-1.84 0-2.66 1.02-3.12 1.73V8.5H9.94c.04.98 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9.26-.66.85-1.35 1.85-1.35 1.3 0 1.82 1.01 1.82 2.49v5.9h3.33v-6.48Z"/></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    trophy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mapPin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    arrowDown:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>',
    arrowUpRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>',
    send:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    spark:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>',
  };

  function getIcon(name) {
    return ICONS[name] || ICONS.spark;
  }

  function getEmblemSvg(key, from = "#e63946", to = "#ff6b00") {
    const gid = `g_${key}_${Math.random().toString(36).slice(2, 6)}`;
    const shapes = {
      solaris: `<polygon points="50,6 63,34 94,38 71,59 77,90 50,74 23,90 29,59 6,38 37,34" fill="url(#${gid})"/><circle cx="50" cy="50" r="14" fill="#070811"/><circle cx="50" cy="50" r="7" fill="#fff"/>`,
      voltara: `<polygon points="56,6 22,54 48,54 42,94 78,44 52,44" fill="url(#${gid})" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`,
      chronox: `<circle cx="50" cy="50" r="38" fill="none" stroke="url(#${gid})" stroke-width="7"/><polygon points="50,22 68,50 50,78 32,50" fill="url(#${gid})"/><circle cx="50" cy="50" r="8" fill="#070811"/>`,
      helix: `<polygon points="50,8 88,30 88,70 50,92 12,70 12,30" fill="none" stroke="url(#${gid})" stroke-width="7"/><path d="M26 36 C50 64, 50 36, 74 64" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
      vulcanix: `<polygon points="50,8 88,50 50,92 12,50" fill="url(#${gid})"/><polygon points="50,26 70,50 50,74 30,50" fill="#070811"/><rect x="44" y="44" width="12" height="12" transform="rotate(45 50 50)" fill="#fff"/>`,
      prismara: `<polygon points="50,8 92,82 8,82" fill="none" stroke="url(#${gid})" stroke-width="7" stroke-linejoin="round"/><polygon points="50,28 74,72 26,72" fill="url(#${gid})"/>`,
      astraea: `<path d="M50 6 L60 40 L94 50 L60 60 L50 94 L40 60 L6 50 L40 40 Z" fill="url(#${gid})"/><circle cx="50" cy="50" r="10" fill="#fff"/>`,
      cipheron: `<path d="M50 8 L86 24 V52 C86 73 70 86 50 94 C30 86 14 73 14 52 V24 Z" fill="none" stroke="url(#${gid})" stroke-width="7"/><rect x="38" y="38" width="24" height="24" rx="5" fill="url(#${gid})"/>`,
      polyvox: `<circle cx="50" cy="50" r="12" fill="#fff"/><path d="M28 28 A31 31 0 0 0 28 72 M72 28 A31 31 0 0 1 72 72" fill="none" stroke="url(#${gid})" stroke-width="7" stroke-linecap="round"/><path d="M16 18 A46 46 0 0 0 16 82 M84 18 A46 46 0 0 1 84 82" fill="none" stroke="url(#${gid})" stroke-width="5" stroke-linecap="round" opacity="0.65"/>`,
      beacon: `<polygon points="50,10 62,40 92,50 62,60 50,90 38,60 8,50 38,40" fill="none" stroke="url(#${gid})" stroke-width="6"/><circle cx="50" cy="50" r="16" fill="url(#${gid})"/>`,
      scribe: `<rect x="20" y="16" width="60" height="68" rx="8" fill="none" stroke="url(#${gid})" stroke-width="7"/><line x1="34" y1="36" x2="66" y2="36" stroke="#fff" stroke-width="5"/><line x1="34" y1="52" x2="66" y2="52" stroke="url(#${gid})" stroke-width="5"/><line x1="34" y1="68" x2="54" y2="68" stroke="#fff" stroke-width="5"/>`,
      vault: `<rect x="16" y="20" width="68" height="60" rx="10" fill="none" stroke="url(#${gid})" stroke-width="7"/><circle cx="50" cy="50" r="14" fill="url(#${gid})"/>`,
      titan: `<polygon points="50,6 90,28 78,86 22,86 10,28" fill="url(#${gid})"/><polygon points="50,24 68,42 60,72 40,72 32,42" fill="#070811"/>`,
      oracle: `<ellipse cx="50" cy="50" rx="40" ry="24" fill="none" stroke="url(#${gid})" stroke-width="7"/><circle cx="50" cy="50" r="13" fill="url(#${gid})"/>`,
      metric: `<rect x="16" y="54" width="16" height="30" rx="3" fill="url(#${gid})"/><rect x="42" y="34" width="16" height="50" rx="3" fill="#fff"/><rect x="68" y="16" width="16" height="68" rx="3" fill="url(#${gid})"/>`,
      reel: `<rect x="12" y="22" width="76" height="56" rx="10" fill="none" stroke="url(#${gid})" stroke-width="7"/><polygon points="43,36 68,50 43,64" fill="url(#${gid})"/>`,
    };
    const body = shapes[key] || shapes.solaris;
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${escapeAttr(from)}"/><stop offset="100%" stop-color="${escapeAttr(to)}"/></linearGradient></defs>${body}</svg>`;
  }

  function getSkylineSvg(from, to) {
    return `
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="skylineGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${escapeAttr(from)}" stop-opacity="0.32"/>
            <stop offset="50%" stop-color="${escapeAttr(to)}" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="${escapeAttr(from)}" stop-opacity="0.3"/>
          </linearGradient>
        </defs>
        <g class="skyline-layer-far" fill="url(#skylineGlow)">
          <path d="M0,320 L0,190 L55,190 L55,150 L95,150 L95,210 L145,210 L145,118 L192,118 L192,90 L215,90 L215,118 L245,118 L245,200 L310,200 L310,140 L370,140 L370,175 L430,175 L430,96 L465,68 L500,96 L500,195 L575,195 L575,132 L645,132 L645,165 L710,165 L710,74 L735,44 L760,74 L760,155 L830,155 L830,115 L895,115 L895,180 L960,180 L960,104 L1020,104 L1020,170 L1085,170 L1085,126 L1150,126 L1150,190 L1220,190 L1220,98 L1275,98 L1275,160 L1340,160 L1340,124 L1395,124 L1395,196 L1440,196 L1440,320 Z"/>
        </g>
        <g class="skyline-layer-near" fill="#06070f" stroke="${escapeAttr(to)}" stroke-opacity="0.24" stroke-width="1.5">
          <path d="M0,320 L0,235 L70,235 L70,188 L120,188 L120,250 L210,250 L210,165 L270,165 L270,220 L345,220 L345,192 L415,192 L415,248 L515,248 L515,160 L585,160 L585,226 L675,226 L675,178 L755,178 L755,240 L860,240 L860,168 L930,168 L930,232 L1015,232 L1015,152 L1080,152 L1080,222 L1175,222 L1175,182 L1245,182 L1245,245 L1335,245 L1335,175 L1405,175 L1405,228 L1440,228 L1440,320 Z"/>
        </g>
      </svg>
    `;
  }

  /* --------------------------------------------------------------------------
     UI BUILDING BLOCKS
     ------------------------------------------------------------------------ */
  function buildHeroGuide(heroKey, theme) {
    const hero = (DATA.heroes && DATA.heroes[heroKey]) || null;
    if (!hero) return null;
    return el("div", { className: "hero-guide-card" }, [
      el("div", {
        className: "hero-guide-emblem",
        html: getEmblemSvg(hero.emblem || heroKey, theme.from, theme.to),
      }),
      el("div", { className: "hero-guide-meta" }, [
        el("p", { className: "hero-guide-name", text: hero.name }),
        el("p", { className: "hero-guide-power", text: hero.power || hero.role }),
        hero.tagline ? el("p", { className: "hero-guide-tag", text: hero.tagline }) : null,
      ]),
    ]);
  }

  function buildSectionHeader(section, theme) {
    if (!isNonEmpty(section.title) && !isNonEmpty(section.kicker) && !isNonEmpty(section.subtitle)) {
      return null;
    }
    return el("div", { className: "section-header" }, [
      el("div", { className: "section-heading-group" }, [
        isNonEmpty(section.kicker)
          ? el("div", { className: "section-kicker" }, [el("span", { text: section.kicker })])
          : null,
        isNonEmpty(section.title) ? el("h2", { className: "section-title", text: section.title }) : null,
        isNonEmpty(section.subtitle)
          ? el("p", { className: "section-subtitle", text: section.subtitle })
          : null,
      ]),
      buildHeroGuide(section.heroGuide, theme),
    ]);
  }

  function buildTags(tags) {
    const valid = Array.isArray(tags) ? tags.filter(isNonEmpty) : [];
    if (!valid.length) return null;
    return el(
      "div",
      { className: "tag-list" },
      valid.map((t) => el("span", { className: "tag", text: t }))
    );
  }

  function withGlare(cardNode) {
    cardNode.classList.add("tilt-card");
    cardNode.appendChild(el("span", { className: "tilt-glare", "aria-hidden": "true" }));
    return cardNode;
  }

  /* --------------------------------------------------------------------------
     SECTION RENDERERS (8 reusable layout types)
     ------------------------------------------------------------------------ */
  function renderHeroSection(section, theme) {
    const item = section.items[0];
    if (!item) return null;

    const actions = [];
    if (item.primaryAction && getSafeUrl(item.primaryAction.url)) {
      actions.push(
        el("a", buildLinkAttrs(item.primaryAction.url, "btn btn-primary"), [
          el("span", { html: getIcon(item.primaryAction.icon || "download") }),
          item.primaryAction.label || "Resume",
        ])
      );
    }
    if (item.secondaryAction && getSafeUrl(item.secondaryAction.url)) {
      actions.push(
        el("a", buildLinkAttrs(item.secondaryAction.url, "btn btn-secondary"), [
          el("span", { html: getIcon(item.secondaryAction.icon || "arrowDown") }),
          item.secondaryAction.label || "Explore",
        ])
      );
    }

    const quickLinks = (Array.isArray(item.quickLinks) ? item.quickLinks : [])
      .filter((lnk) => lnk && getSafeUrl(lnk.url) && isNonEmpty(lnk.label))
      .map((lnk) =>
        el("a", buildLinkAttrs(lnk.url, "hero-chip-link"), [
          el("span", { html: getIcon(lnk.icon || "external") }),
          lnk.label,
        ])
      );

    const highlights = (Array.isArray(item.highlights) ? item.highlights : []).filter(
      (h) => h && isNonEmpty(h.value) && isNonEmpty(h.label)
    );

    const hero = (DATA.heroes && DATA.heroes[section.heroGuide]) || { emblem: "solaris" };

    const crestPanel = withGlare(
      el("div", { className: "comic-panel hero-crest-panel" }, [
        el("div", { className: "hero-emblem-stage" }, [
          el("div", { className: "hero-orbit-ring", "aria-hidden": "true" }),
          el("div", { className: "hero-orbit-ring hero-orbit-ring-inner", "aria-hidden": "true" }),
          el("div", {
            className: "hero-emblem-core",
            html: getEmblemSvg(hero.emblem || "solaris", theme.from, theme.to),
          }),
        ]),
        highlights.length
          ? el(
              "div",
              { className: "hero-stats-row" },
              highlights.map((h) =>
                el("div", { className: "hero-stat" }, [
                  el("span", { className: "hero-stat-val", text: h.value }),
                  el("span", { className: "hero-stat-label", text: h.label }),
                ])
              )
            )
          : null,
      ])
    );

    return el("div", { className: "hero-wrapper" }, [
      el("div", {
        className: "hero-skyline",
        "aria-hidden": "true",
        html: getSkylineSvg(theme.from, theme.to),
      }),
      el("div", { className: "section-inner" }, [
        el("div", { className: "hero-grid" }, [
          el("div", { className: "hero-copy" }, [
            isNonEmpty(item.kicker)
              ? el("div", { className: "section-kicker" }, [el("span", { text: item.kicker })])
              : null,
            isNonEmpty(item.name) ? el("h1", { className: "hero-name", text: item.name }) : null,
            isNonEmpty(item.role) ? el("p", { className: "hero-role", text: item.role }) : null,
            isNonEmpty(item.location)
              ? el("p", { className: "hero-location" }, [
                  el("span", { html: getIcon("mapPin") }),
                  item.location,
                ])
              : null,
            isNonEmpty(item.summary)
              ? el("p", { className: "hero-summary", text: item.summary })
              : null,
            actions.length ? el("div", { className: "hero-actions" }, actions) : null,
            quickLinks.length ? el("div", { className: "hero-quick-links" }, quickLinks) : null,
          ]),
          crestPanel,
        ]),
      ]),
    ]);
  }

  function renderTextSection(section) {
    const valid = section.items.filter(
      (i) => i && (isNonEmpty(i.heading) || isNonEmpty(i.body))
    );
    if (!valid.length) return null;

    return el(
      "div",
      { className: "text-layout" },
      valid.map((item) => {
        const meta = (Array.isArray(item.meta) ? item.meta : []).filter(
          (m) => m && isNonEmpty(m.label) && isNonEmpty(m.value)
        );
        return withGlare(
          el("article", { className: "comic-panel text-panel reveal-item" }, [
            isNonEmpty(item.heading)
              ? el("h3", { className: "text-heading", text: item.heading })
              : null,
            isNonEmpty(item.body) ? el("p", { className: "text-body", text: item.body }) : null,
            buildTags(item.tags),
            meta.length
              ? el(
                  "div",
                  { className: "text-meta-grid" },
                  meta.map((m) =>
                    el("div", {}, [
                      el("span", { className: "text-meta-label", text: m.label }),
                      el("span", { className: "text-meta-value", text: m.value }),
                    ])
                  )
                )
              : null,
          ])
        );
      })
    );
  }

  function renderTimelineSection(section) {
    const valid = section.items.filter(
      (i) => i && (isNonEmpty(i.title) || isNonEmpty(i.description))
    );
    if (!valid.length) return null;

    return el(
      "div",
      { className: "timeline-list" },
      valid.map((item) =>
        el("article", { className: "comic-panel timeline-item reveal-item" }, [
          el("span", { className: "timeline-node", "aria-hidden": "true" }),
          el("div", { className: "timeline-top" }, [
            el("div", {}, [
              isNonEmpty(item.title)
                ? el("h3", { className: "timeline-title", text: item.title })
                : null,
              isNonEmpty(item.organization)
                ? el("p", { className: "timeline-org", text: item.organization })
                : null,
            ]),
            isNonEmpty(item.period) || isNonEmpty(item.badge)
              ? el("div", { className: "timeline-pills" }, [
                  isNonEmpty(item.period)
                    ? el("span", { className: "timeline-period", text: item.period })
                    : null,
                  isNonEmpty(item.badge)
                    ? el("span", { className: "timeline-badge", text: item.badge })
                    : null,
                ])
              : null,
          ]),
          isNonEmpty(item.description)
            ? el("p", { className: "timeline-desc", text: item.description })
            : null,
          buildTags(item.tags),
        ])
      )
    );
  }

  function renderCardsSection(section) {
    const valid = section.items.filter(
      (i) => i && (isNonEmpty(i.title) || isNonEmpty(i.description))
    );
    if (!valid.length) return null;

    const opts = section.layoutOptions || {};
    const enableFilters = opts.enableFilters !== false;
    const initialCount = Number(opts.initialCount || DATA.meta.defaultShowMoreCount || 6);
    const colsClass = opts.columns === 2 ? "cards-grid cols-2" : "cards-grid";

    // Collect unique tags for filter buttons
    const tagSet = new Set();
    valid.forEach((item) => {
      if (Array.isArray(item.tags)) {
        item.tags.filter(isNonEmpty).forEach((t) => tagSet.add(t.trim()));
      }
    });
    const allTags = Array.from(tagSet);

    let activeTag = "All";
    let expanded = false;

    const wrapper = el("div", { className: "cards-wrapper" });
    const grid = el("div", { className: colsClass });
    const showMoreWrap = el("div", { className: "show-more-wrap", hidden: true });
    const showMoreBtn = el("button", {
      type: "button",
      className: "btn btn-secondary btn-sm",
      text: "Show More",
    });
    showMoreWrap.appendChild(showMoreBtn);

    const cardNodes = valid.map((item) => {
      const links = (Array.isArray(item.links) ? item.links : [])
        .filter((l) => l && getSafeUrl(l.url) && isNonEmpty(l.label))
        .map((l) =>
          el("a", buildLinkAttrs(l.url, "btn btn-secondary btn-sm"), [
            el("span", { html: getIcon(l.icon || "external") }),
            l.label,
          ])
        );

      const card = withGlare(
        el(
          "article",
          {
            className: "comic-panel card-item reveal-item",
            "data-tags": (item.tags || []).map((t) => String(t).trim()).join("||"),
          },
          [
            isNonEmpty(item.date) || isNonEmpty(item.highlight)
              ? el("div", { className: "card-top" }, [
                  isNonEmpty(item.date)
                    ? el("span", { className: "card-date", text: item.date })
                    : el("span"),
                  isNonEmpty(item.highlight)
                    ? el("span", { className: "card-highlight" }, [
                        el("span", { text: item.highlight }),
                      ])
                    : null,
                ])
              : null,
            isNonEmpty(item.title) ? el("h3", { className: "card-title", text: item.title }) : null,
            isNonEmpty(item.subtitle)
              ? el("p", { className: "card-subtitle", text: item.subtitle })
              : null,
            isNonEmpty(item.description)
              ? el("p", { className: "card-desc", text: item.description })
              : null,
            buildTags(item.tags),
            links.length ? el("div", { className: "card-links" }, links) : null,
          ]
        )
      );
      grid.appendChild(card);
      return card;
    });

    function updateVisibility() {
      const matching = cardNodes.filter((card) => {
        if (activeTag === "All") return true;
        const tags = (card.getAttribute("data-tags") || "").split("||");
        return tags.includes(activeTag);
      });

      const limit = expanded ? matching.length : initialCount;
      cardNodes.forEach((c) => {
        c.hidden = true;
      });
      matching.slice(0, limit).forEach((c) => {
        c.hidden = false;
      });

      if (matching.length > initialCount) {
        showMoreWrap.hidden = false;
        showMoreBtn.textContent = expanded
          ? "Show Less"
          : `Show More (${matching.length - initialCount} more)`;
      } else {
        showMoreWrap.hidden = true;
      }
    }

    if (enableFilters && allTags.length > 1) {
      const filterBar = el("div", { className: "filter-bar", role: "group", "aria-label": "Filter items" });
      ["All", ...allTags].forEach((tag) => {
        const btn = el("button", {
          type: "button",
          className: `filter-btn${tag === "All" ? " is-active" : ""}`,
          text: tag,
          onClick: () => {
            activeTag = tag;
            expanded = false;
            filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");
            updateVisibility();
          },
        });
        filterBar.appendChild(btn);
      });
      wrapper.appendChild(filterBar);
    }

    showMoreBtn.addEventListener("click", () => {
      expanded = !expanded;
      updateVisibility();
    });

    updateVisibility();
    wrapper.appendChild(grid);
    wrapper.appendChild(showMoreWrap);
    return wrapper;
  }

  function renderBadgesSection(section) {
    const valid = section.items.filter((i) => i && isNonEmpty(i.label));
    if (!valid.length) return null;

    const hasCategories = valid.some((i) => isNonEmpty(i.category));
    const renderBadge = (item) =>
      el("div", { className: "power-badge reveal-item" }, [
        el("span", { className: "power-badge-dot", "aria-hidden": "true" }),
        el("span", { text: item.label }),
        isNonEmpty(item.value)
          ? el("span", { className: "power-badge-value", text: item.value })
          : null,
      ]);

    if (!hasCategories) {
      return el("div", { className: "comic-panel badge-group" }, [
        el("div", { className: "badges-grid" }, valid.map(renderBadge)),
      ]);
    }

    const groups = new Map();
    valid.forEach((item) => {
      const cat = isNonEmpty(item.category) ? item.category : "More";
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat).push(item);
    });

    return el(
      "div",
      { className: "badges-groups" },
      Array.from(groups.entries()).map(([cat, list]) =>
        el("div", { className: "comic-panel badge-group reveal-item" }, [
          el("h3", { className: "badge-group-title", text: cat }),
          el("div", { className: "badges-grid" }, list.map(renderBadge)),
        ])
      )
    );
  }

  function renderGallerySection(section) {
    const valid = section.items.filter(
      (i) => i && (isNonEmpty(i.title) || isNonEmpty(i.image) || isNonEmpty(i.url))
    );
    if (!valid.length) return null;

    return el(
      "div",
      { className: "gallery-grid" },
      valid.map((item) => {
        const media = el("div", { className: "gallery-media" });
        if (isNonEmpty(item.image) && getSafeUrl(item.image)) {
          const img = el("img", {
            src: getSafeUrl(item.image),
            alt: item.title || "Gallery item",
            loading: "lazy",
          });
          img.addEventListener("error", () => {
            img.remove();
            media.appendChild(el("span", { html: getIcon(item.isVideo ? "play" : "spark") }));
          });
          media.appendChild(img);
        } else {
          media.appendChild(el("span", { html: getIcon(item.isVideo ? "play" : "spark") }));
        }

        if (item.isVideo) {
          media.appendChild(
            el("span", { className: "gallery-play", html: getIcon("play") })
          );
        }

        return el(
          "button",
          {
            type: "button",
            className: "comic-panel gallery-card reveal-item",
            onClick: () => openLightbox(item),
          },
          [
            media,
            el("div", { className: "gallery-meta" }, [
              isNonEmpty(item.title) ? el("h3", { className: "gallery-title", text: item.title }) : null,
              isNonEmpty(item.caption)
                ? el("p", { className: "gallery-caption", text: item.caption })
                : null,
              buildTags(item.tags),
            ]),
          ]
        );
      })
    );
  }

  function renderLinksSection(section) {
    const valid = section.items.filter(
      (i) => i && isNonEmpty(i.label) && getSafeUrl(i.url)
    );
    if (!valid.length) return null;

    return el(
      "div",
      { className: "links-grid" },
      valid.map((item) =>
        withGlare(
          el("a", buildLinkAttrs(item.url, "comic-panel link-tile reveal-item"), [
            el("span", { className: "link-icon-wrap", html: getIcon(item.icon || "external") }),
            el("div", { className: "link-info" }, [
              el("div", { className: "link-label-row" }, [
                el("span", { className: "link-label", text: item.label }),
                isNonEmpty(item.badge)
                  ? el("span", { className: "link-badge", text: item.badge })
                  : null,
              ]),
              isNonEmpty(item.handle)
                ? el("span", { className: "link-handle", text: item.handle })
                : null,
            ]),
            el("span", { className: "link-arrow", html: getIcon("arrowUpRight") }),
          ])
        )
      )
    );
  }

  function renderContactSection(section) {
    const item = section.items[0];
    if (!item || (!isNonEmpty(item.email) && !isNonEmpty(item.phone) && !isNonEmpty(item.location))) {
      return null;
    }

    const channels = [];
    if (isNonEmpty(item.email)) {
      const copyBtn = el("button", {
        type: "button",
        className: "copy-btn",
        text: "Copy",
        onClick: () => {
          navigator.clipboard?.writeText(item.email).then(() => {
            copyBtn.textContent = "Copied!";
            setTimeout(() => {
              copyBtn.textContent = "Copy";
            }, 1500);
          });
        },
      });
      channels.push(
        el("div", { className: "contact-channel" }, [
          el("div", { className: "contact-channel-left" }, [
            el("span", { html: getIcon("mail") }),
            el("div", {}, [
              el("span", { className: "contact-channel-label", text: "Email" }),
              el("a", {
                className: "contact-channel-val",
                href: `mailto:${item.email}`,
                text: item.email,
              }),
            ]),
          ]),
          copyBtn,
        ])
      );
    }

    if (isNonEmpty(item.phone)) {
      channels.push(
        el("div", { className: "contact-channel" }, [
          el("div", { className: "contact-channel-left" }, [
            el("span", { html: getIcon("phone") }),
            el("div", {}, [
              el("span", { className: "contact-channel-label", text: "Phone" }),
              el("a", {
                className: "contact-channel-val",
                href: `tel:${item.phone.replace(/\s+/g, "")}`,
                text: item.phone,
              }),
            ]),
          ]),
        ])
      );
    }

    if (isNonEmpty(item.location)) {
      channels.push(
        el("div", { className: "contact-channel" }, [
          el("div", { className: "contact-channel-left" }, [
            el("span", { html: getIcon("mapPin") }),
            el("div", {}, [
              el("span", { className: "contact-channel-label", text: "Location" }),
              el("span", { className: "contact-channel-val", text: item.location }),
            ]),
          ]),
        ])
      );
    }

    const infoPanel = el("div", { className: "comic-panel contact-info-panel reveal-item" }, [
      el("div", { className: "contact-channels" }, channels),
      isNonEmpty(item.availabilityNote)
        ? el("p", { className: "contact-note", text: item.availabilityNote })
        : null,
    ]);

    if (!isNonEmpty(item.email)) {
      return infoPanel;
    }

    const status = el("p", { className: "contact-status", role: "status", "aria-live": "polite" });
    const nameInput = el("input", { type: "text", id: "contact-name", required: true, placeholder: "Your name" });
    const subjectInput = el("input", { type: "text", id: "contact-subject", placeholder: "Opportunity / Project inquiry" });
    const msgInput = el("textarea", { id: "contact-msg", required: true, placeholder: "Write a short message..." });

    const form = el(
      "form",
      {
        className: "contact-form",
        onSubmit: (e) => {
          e.preventDefault();
          const subj = encodeURIComponent(
            subjectInput.value.trim() || `Portfolio message from ${nameInput.value.trim()}`
          );
          const body = encodeURIComponent(
            `Hi,\n\n${msgInput.value.trim()}\n\n— ${nameInput.value.trim()}`
          );
          window.location.href = `mailto:${item.email}?subject=${subj}&body=${body}`;
          status.textContent = "Opening your email client...";
        },
      },
      [
        el("div", { className: "form-field" }, [
          el("label", { for: "contact-name", text: "Name" }),
          nameInput,
        ]),
        el("div", { className: "form-field" }, [
          el("label", { for: "contact-subject", text: "Subject" }),
          subjectInput,
        ]),
        el("div", { className: "form-field" }, [
          el("label", { for: "contact-msg", text: "Message" }),
          msgInput,
        ]),
        el("button", { type: "submit", className: "btn btn-primary" }, [
          el("span", { html: getIcon("send") }),
          "Send Dispatch",
        ]),
        status,
      ]
    );

    const formPanel = el("div", { className: "comic-panel contact-form-panel reveal-item" }, [form]);

    return el("div", { className: "contact-grid" }, [infoPanel, formPanel]);
  }

  const RENDERERS = {
    hero: renderHeroSection,
    text: renderTextSection,
    timeline: renderTimelineSection,
    cards: renderCardsSection,
    badges: renderBadgesSection,
    gallery: renderGallerySection,
    links: renderLinksSection,
    contact: renderContactSection,
  };

  /* --------------------------------------------------------------------------
     LIGHTBOX
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxMedia = document.getElementById("lightbox-media");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxLink = document.getElementById("lightbox-link");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(item) {
    if (!lightbox) return;
    lightboxMedia.innerHTML = "";
    if (isNonEmpty(item.image) && getSafeUrl(item.image)) {
      lightboxMedia.appendChild(
        el("img", { src: getSafeUrl(item.image), alt: item.title || "Preview" })
      );
    }
    lightboxTitle.textContent = item.title || "";
    lightboxDesc.textContent = item.caption || item.description || "";
    const safeUrl = getSafeUrl(item.url);
    if (safeUrl) {
      lightboxLink.href = safeUrl;
      lightboxLink.hidden = false;
    } else {
      lightboxLink.hidden = true;
    }
    lightbox.hidden = false;
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) closeLightbox();
  });

  /* --------------------------------------------------------------------------
     BUILD PAGE FROM content.js
     ------------------------------------------------------------------------ */
  function buildSite() {
    const meta = DATA.meta || {};
    document.title = meta.siteTitle || "Portfolio";

    // Intro overlay
    const introEmblem = document.getElementById("intro-emblem");
    const introStamp = document.getElementById("intro-stamp");
    const introTitle = document.getElementById("intro-title");
    const introSubtitle = document.getElementById("intro-subtitle");
    if (introEmblem) introEmblem.innerHTML = getEmblemSvg(meta.brandEmblem || "solaris", "#e63946", "#ff6b00");
    if (introStamp) introStamp.textContent = meta.introStamp || "ISSUE #01";
    if (introTitle) introTitle.textContent = meta.introTitle || meta.brandName || "Portfolio";
    if (introSubtitle) introSubtitle.textContent = meta.introSubtitle || "";

    // Header brand
    const brandEmblem = document.getElementById("brand-emblem");
    const brandText = document.getElementById("brand-text");
    if (brandEmblem) {
      brandEmblem.innerHTML = getEmblemSvg(meta.brandEmblem || "solaris", "#e63946", "#ff6b00");
    }
    if (brandText) {
      brandText.textContent = "";
      brandText.appendChild(document.createTextNode(meta.brandName || "Portfolio"));
      if (isNonEmpty(meta.brandSuffix)) {
        brandText.appendChild(document.createTextNode(" "));
        brandText.appendChild(el("span", { text: meta.brandSuffix }));
      }
    }

    const main = document.getElementById("main-content");
    const navList = document.getElementById("nav-links");
    if (!main || !navList) return;

    main.innerHTML = "";
    navList.innerHTML = "";
    state.renderedSections = [];

    DATA.sections.forEach((section) => {
      if (!section || section.visible === false) return;
      if (!Array.isArray(section.items) || section.items.length === 0) return;
      const renderer = RENDERERS[section.type];
      if (!renderer) return;

      const theme = resolveTheme(section.theme);
      const bodyNode = renderer(section, theme);
      if (!bodyNode) return;

      const sectionEl = el(
        "section",
        {
          id: section.id,
          className: `portfolio-section section-${section.type}`,
          "data-theme-from": theme.from,
          "data-theme-to": theme.to,
          "data-theme-glow": theme.glow,
          style: {
            "--sec-from": theme.from,
            "--sec-to": theme.to,
            "--sec-glow": theme.glow,
          },
        },
        section.type === "hero"
          ? [bodyNode]
          : [el("div", { className: "section-inner" }, [buildSectionHeader(section, theme), bodyNode])]
      );

      main.appendChild(sectionEl);
      state.renderedSections.push({ section, element: sectionEl, theme });

      // Add auto-generated nav item
      const label = section.navLabel || section.title || section.id;
      const navLink = el("a", {
        className: "nav-link",
        href: `#${section.id}`,
        text: label,
        "data-target": section.id,
        style: {
          "--sec-from": theme.from,
          "--sec-to": theme.to,
          "--sec-glow": theme.glow,
        },
      });
      navList.appendChild(el("li", {}, [navLink]));
    });

    // Set initial theme to first visible section
    if (state.renderedSections.length) {
      setRootTheme(state.renderedSections[0].theme);
    }

    // Footer
    const footerInner = document.getElementById("footer-inner");
    if (footerInner) {
      const year = new Date().getFullYear();
      footerInner.innerHTML = "";
      footerInner.appendChild(
        el("p", {
          className: "footer-tagline",
          text: `© ${year} ${meta.copyrightName || meta.brandName || "Portfolio"} — ${meta.footerTagline || ""}`.trim(),
        })
      );
      footerInner.appendChild(
        el("a", { className: "footer-top-btn", href: "#hero", text: "Back to Top ↑" })
      );
    }
  }

  /* --------------------------------------------------------------------------
     MOBILE NAV & SCROLL SPY
     ------------------------------------------------------------------------ */
  function setupNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("site-nav");
    const header = document.getElementById("site-header");
    const progressBar = document.getElementById("scroll-progress-bar");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    const closeMenu = () => {
      nav?.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    };

    toggle?.addEventListener("click", () => {
      const open = nav?.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(Boolean(open)));
      document.body.classList.toggle("nav-open", Boolean(open));
    });

    navLinks.forEach((lnk) => lnk.addEventListener("click", closeMenu));

    const updateScrollUI = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;
      header?.classList.toggle("is-scrolled", scrollTop > 24);
    };

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    // IntersectionObserver for active section highlight & theme shift
    if ("IntersectionObserver" in window && state.renderedSections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            const found = state.renderedSections.find((s) => s.element.id === id);
            if (!found) return;

            setRootTheme(found.theme);
            navLinks.forEach((lnk) => {
              lnk.classList.toggle("is-active", lnk.getAttribute("data-target") === id);
            });
          });
        },
        { rootMargin: "-38% 0px -52% 0px", threshold: 0.01 }
      );
      state.renderedSections.forEach((s) => observer.observe(s.element));
    }
  }

  /* --------------------------------------------------------------------------
     3D CARD TILT & SPECULAR GLARE
     ------------------------------------------------------------------------ */
  function setupTilt() {
    if (REDUCED_MOTION) return;
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * 9;
        const rotX = (0.5 - py) * 9;
        card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-3px)`;
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* --------------------------------------------------------------------------
     CANVAS PARTICLE SPARKS, MOUSE TRAIL & CLICK BURSTS
     ------------------------------------------------------------------------ */
  function setupCanvasFx() {
    if (REDUCED_MOTION) return;
    const canvas = document.getElementById("fx-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    // Subtle ambient drifting sparks
    const count = Math.min(34, Math.max(16, Math.floor(w / 45)));
    state.particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.18 - Math.random() * 0.42,
      r: 1 + Math.random() * 1.9,
      alpha: 0.16 + Math.random() * 0.35,
      useTo: Math.random() > 0.5,
    }));

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        state.sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4,
          life: 1,
          r: 1.5 + Math.random() * 1.8,
          color: Math.random() > 0.5 ? state.activeTheme.from : state.activeTheme.to,
        });
        if (state.sparks.length > 60) state.sparks.shift();
      },
      { passive: true }
    );

    const words = DATA.meta.burstWords || ["ZAP!", "POW!", "FLASH!"];
    window.addEventListener("click", (e) => {
      // Spawn particle burst
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
        const speed = 1.6 + Math.random() * 3.2;
        state.sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          r: 1.8 + Math.random() * 2.2,
          color: i % 2 === 0 ? state.activeTheme.from : state.activeTheme.to,
        });
      }

      // Subtle comic word burst (skip form controls)
      if (
        DATA.meta.enableClickBursts !== false &&
        !e.target.closest("input, textarea, select, label, button[type='submit']")
      ) {
        const burst = el("span", {
          className: "comic-burst",
          text: words[Math.floor(Math.random() * words.length)],
          style: {
            left: `${e.clientX}px`,
            top: `${e.clientY}px`,
            "--burst-from": state.activeTheme.from,
            "--burst-to": state.activeTheme.to,
          },
        });
        document.body.appendChild(burst);

        if (HAS_GSAP) {
          window.gsap
            .timeline({ onComplete: () => burst.remove() })
            .to(burst, { scale: 1, y: -18, rotation: (Math.random() - 0.5) * 20, duration: 0.22, ease: "back.out(2)" })
            .to(burst, { opacity: 0, y: -42, scale: 0.85, duration: 0.38, ease: "power2.in" });
        } else {
          burst.animate(
            [
              { transform: "translate(-50%, -50%) scale(0.4) rotate(-8deg)", opacity: 1 },
              { transform: "translate(-50%, -85%) scale(1) rotate(6deg)", opacity: 1, offset: 0.35 },
              { transform: "translate(-50%, -130%) scale(0.85) rotate(10deg)", opacity: 0 },
            ],
            { duration: 600, easing: "ease-out" }
          ).onfinish = () => burst.remove();
        }
      }
    });

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);

      state.particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) {
          p.y = h + 8;
          p.x = Math.random() * w;
        }
        if (p.x < -8) p.x = w + 8;
        if (p.x > w + 8) p.x = -8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.useTo ? state.activeTheme.to : state.activeTheme.from;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });

      for (let i = state.sparks.length - 1; i >= 0; i--) {
        const s = state.sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.032;
        if (s.life <= 0) {
          state.sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.life * 0.75;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    tick();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        tick();
      }
    });
  }

  /* --------------------------------------------------------------------------
     PAGE-FLIP INTRO (< 2s) & GSAP SCROLL CHOREOGRAPHY
     ------------------------------------------------------------------------ */
  function runAnimations() {
    const intro = document.getElementById("intro-overlay");
    if (REDUCED_MOTION || !intro) {
      intro?.classList.add("is-hidden");
      return;
    }

    if (!HAS_GSAP) {
      // Quick CSS fallback dismissal
      setTimeout(() => intro.classList.add("is-hidden"), 600);
      return;
    }

    const gsap = window.gsap;
    document.body.classList.add("intro-active");

    const tl = gsap.timeline({
      onComplete: () => {
        intro.classList.add("is-hidden");
        document.body.classList.remove("intro-active");
      },
    });

    tl.from(".intro-card", { scale: 0.86, opacity: 0, duration: 0.36, ease: "back.out(1.6)" })
      .to(".intro-page-front", {
        rotateY: -102,
        opacity: 0,
        duration: 0.72,
        delay: 0.32,
        ease: "power3.inOut",
      })
      .to(intro, { opacity: 0, duration: 0.25, ease: "power2.out" }, "-=0.22");

    // Hero entrance
    gsap.from(".hero-copy > *", {
      y: 26,
      opacity: 0,
      duration: 0.65,
      stagger: 0.07,
      delay: 0.85,
      ease: "power3.out",
    });
    gsap.from(".hero-crest-panel", {
      scale: 0.9,
      opacity: 0,
      duration: 0.75,
      delay: 0.95,
      ease: "back.out(1.4)",
    });

    if (!HAS_SCROLLTRIGGER) return;

    // Parallax skyline depth
    gsap.to(".skyline-layer-far", {
      y: 55,
      ease: "none",
      scrollTrigger: {
        trigger: ".section-hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
    gsap.to(".skyline-layer-near", {
      y: 26,
      ease: "none",
      scrollTrigger: {
        trigger: ".section-hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Reveal items per section
    state.renderedSections.forEach(({ element }) => {
      if (element.classList.contains("section-hero")) return;
      const header = element.querySelector(".section-header");
      if (header) {
        gsap.from(header, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 82%", once: true },
        });
      }

      const items = element.querySelectorAll(".reveal-item");
      if (items.length) {
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 78%", once: true },
        });
      }
    });
  }

  /* --------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  function init() {
    buildSite();
    setupNavigation();
    setupTilt();
    setupCanvasFx();
    runAnimations();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
