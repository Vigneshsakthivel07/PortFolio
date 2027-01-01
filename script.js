/**
 * ============================================================================
 *  DYNAMIC PORTFOLIO ENGINE  —  script.js
 * ============================================================================
 *  Displate metallic-cinema aesthetic + macOS typography + professional
 *  B.Tech IT layout. Background features anonymous, original male hero
 *  shadow silhouettes ONLY (zero Marvel characters or logos).
 * ============================================================================
 */
(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA || !Array.isArray(DATA.sections)) return;

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const HAS_GSAP = typeof window.gsap !== "undefined";
  const HAS_SCROLLTRIGGER = typeof window.ScrollTrigger !== "undefined";

  if (HAS_GSAP && HAS_SCROLLTRIGGER) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  const state = {
    activeTheme: {
      from: "#dc2626",
      to: "#f97316",
      glow: "rgba(220, 38, 38, 0.34)",
    },
    particles: [],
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
        Object.entries(val).forEach(([prop, pVal]) => node.style.setProperty(prop, pVal));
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
    return isNonEmpty(url) && /^https?:\/\//i.test(url.trim());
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
      from: "#dc2626",
      to: "#f97316",
      glow: "rgba(220, 38, 38, 0.34)",
    };
    if (!theme) return fallback;
    if (typeof theme === "string") return presets[theme] || fallback;
    if (typeof theme === "object") {
      const base = presets[theme.preset] || fallback;
      const from = theme.from || base.from;
      const to = theme.to || base.to;
      return { from, to, glow: theme.glow || `${from}55` };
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
     UI ICONS (clean minimalist stroke icons)
     ------------------------------------------------------------------------ */
  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.38-3.37-1.38-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a2.01 2.01 0 1 0 0 4.02 2.01 2.01 0 0 0 0-4.02ZM20.44 13.02c0-3.21-1.71-4.7-4-4.7-1.84 0-2.66 1.02-3.12 1.73V8.5H9.94c.04.98 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9.26-.66.85-1.35 1.85-1.35 1.3 0 1.82 1.01 1.82 2.49v5.9h3.33v-6.48Z"/></svg>',
    code:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    trophy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55-.47.98-.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mapPin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    arrowDown:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>',
    arrowUpRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>',
    send:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
  };

  function getIcon(name) {
    return ICONS[name] || ICONS.external;
  }

  /* --------------------------------------------------------------------------
     ORIGINAL ANONYMOUS MALE HERO SHADOW SILHOUETTES (Background Only)
     Crafted as sleek Displate-inspired rim-lit dark figures.
     No Marvel characters, no logos, no copyrighted symbols.
     ------------------------------------------------------------------------ */
  function getSilhouetteSvg(key, from = "#dc2626", to = "#f97316") {
    if (!key || key === "none") return "";
    const uid = `sil_${key}_${Math.random().toString(36).slice(2, 6)}`;

    const defs = `
      <defs>
        <linearGradient id="${uid}_rim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${escapeAttr(from)}" stop-opacity="0.95"/>
          <stop offset="55%" stop-color="${escapeAttr(to)}" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="${escapeAttr(from)}" stop-opacity="0.08"/>
        </linearGradient>
        <radialGradient id="${uid}_halo" cx="50%" cy="32%" r="52%">
          <stop offset="0%" stop-color="${escapeAttr(from)}" stop-opacity="0.45"/>
          <stop offset="65%" stop-color="${escapeAttr(to)}" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#000" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${uid}_body" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#0d0f17"/>
          <stop offset="62%" stop-color="#06070b"/>
          <stop offset="100%" stop-color="#040508"/>
        </linearGradient>
      </defs>
    `;

    // 1. Sentinel — Broad-shouldered standing male silhouette with dramatic cloak in shadow
    const sentinel = `
      <circle cx="200" cy="175" r="145" fill="url(#${uid}_halo)"/>
      <circle cx="200" cy="175" r="118" fill="none" stroke="url(#${uid}_rim)" stroke-width="1" opacity="0.32"/>
      <!-- Flowing shadow cape behind figure -->
      <path d="M142,155 C106,210 72,320 56,490 L344,490 C328,325 292,212 258,155 Z" fill="#07080d" stroke="url(#${uid}_rim)" stroke-width="1.2" opacity="0.9"/>
      <!-- Male heroic figure silhouette -->
      <path d="M200,72
               C218,72 230,86 230,104 C230,119 221,131 212,136
               L216,148
               C248,156 278,172 288,196
               L298,274 C300,288 286,294 278,284 L264,228
               L254,308 L266,490 L220,490 L205,342 L195,342 L180,490 L134,490
               L146,308 L136,228 L122,284 C114,294 100,288 102,274 L112,196
               C122,172 152,156 184,148
               L188,136 C179,131 170,119 170,104 C170,86 182,72 200,72 Z"
            fill="url(#${uid}_body)" stroke="url(#${uid}_rim)" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Subtle rim accent highlight on shoulders -->
      <path d="M126,184 C146,164 170,154 188,149 M212,149 C230,154 254,164 274,184"
            fill="none" stroke="${escapeAttr(to)}" stroke-width="1.8" stroke-linecap="round" opacity="0.78"/>
    `;

    // 2. Architect — Cloaked standing male shadow overlooking horizon
    const architect = `
      <ellipse cx="220" cy="210" rx="150" ry="165" fill="url(#${uid}_halo)"/>
      <path d="M225,88
               C244,88 256,102 254,122 C252,134 244,144 236,149
               L244,162 C276,172 302,195 314,234 L334,490 L122,490
               L142,248 C154,200 176,176 204,162 L212,149
               C203,144 196,133 196,120 C196,100 208,88 225,88 Z"
            fill="url(#${uid}_body)" stroke="url(#${uid}_rim)" stroke-width="2"/>
      <line x1="80" y1="310" x2="355" y2="310" stroke="url(#${uid}_rim)" stroke-width="1" opacity="0.22"/>
    `;

    // 3. Striker — Angled athletic male shadow silhouette in stride
    const striker = `
      <ellipse cx="215" cy="220" rx="145" ry="155" fill="url(#${uid}_halo)"/>
      <path d="M236,92
               C252,92 263,105 262,122 C260,136 250,146 240,151
               L246,166 C272,178 294,196 310,226 L332,262 C338,272 325,282 315,274 L282,238
               L264,306 L310,490 L262,490 L226,356 L168,490 L118,490
               L174,316 L166,242 L116,282 C106,290 95,278 102,268 L146,204
               C164,178 188,166 212,158 L216,144
               C210,136 208,125 210,114 C212,101 222,92 236,92 Z"
            fill="url(#${uid}_body)" stroke="url(#${uid}_rim)" stroke-width="2" stroke-linejoin="round"/>
    `;

    // 4. Guardian — Upright broad-shouldered silhouette framed by thin orbital arc
    const guardian = `
      <circle cx="210" cy="210" r="150" fill="url(#${uid}_halo)"/>
      <circle cx="210" cy="210" r="132" fill="none" stroke="url(#${uid}_rim)" stroke-width="1.2" opacity="0.28"/>
      <path d="M210,80
               C227,80 239,93 239,110 C239,124 231,136 222,141
               L226,154 C260,164 286,184 294,212 L302,312 C302,324 288,328 282,318 L268,242
               L260,330 L270,490 L226,490 L214,352 L206,352 L194,490 L150,490
               L160,330 L152,242 L138,318 C132,328 118,324 118,312 L126,212
               C134,184 160,164 194,154 L198,141
               C189,136 181,124 181,110 C181,93 193,80 210,80 Z"
            fill="url(#${uid}_body)" stroke="url(#${uid}_rim)" stroke-width="2" stroke-linejoin="round"/>
    `;

    // 5. Monolith — Tall lone male shadow centered in a vertical spotlight column
    const monolith = `
      <polygon points="118,0 302,0 340,490 80,490" fill="url(#${uid}_halo)" opacity="0.52"/>
      <path d="M210,94
               C225,94 236,106 236,122 C236,135 229,146 221,150
               L225,164 C252,172 272,190 278,220 L282,328 L256,336 L262,490
               L222,490 L213,360 L207,360 L198,490 L158,490 L164,336 L138,328 L142,220
               C148,190 168,172 195,164 L199,150
               C191,146 184,135 184,122 C184,106 195,94 210,94 Z"
            fill="url(#${uid}_body)" stroke="url(#${uid}_rim)" stroke-width="1.9" stroke-linejoin="round"/>
    `;

    const map = { sentinel, architect, striker, guardian, monolith };
    const body = map[key] || sentinel;
    return `<svg viewBox="0 0 400 490" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}${body}</svg>`;
  }

  /* --------------------------------------------------------------------------
     SHARED BUILDERS
     ------------------------------------------------------------------------ */
  function buildSectionHeader(section) {
    if (!isNonEmpty(section.title) && !isNonEmpty(section.kicker) && !isNonEmpty(section.subtitle)) {
      return null;
    }
    return el("div", { className: "section-header" }, [
      isNonEmpty(section.kicker) ? el("p", { className: "section-kicker", text: section.kicker }) : null,
      isNonEmpty(section.title) ? el("h2", { className: "section-title", text: section.title }) : null,
      isNonEmpty(section.subtitle) ? el("p", { className: "section-subtitle", text: section.subtitle }) : null,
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

  function withGlare(node) {
    node.classList.add("tilt-card");
    node.appendChild(el("span", { className: "tilt-glare", "aria-hidden": "true" }));
    return node;
  }

  /* --------------------------------------------------------------------------
     SECTION RENDERERS (8 reusable types)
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
          item.secondaryAction.label || "Projects",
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

    // Displate-style framed metal poster with anonymous male hero shadow silhouette
    const posterCard = withGlare(
      el("div", { className: "poster-frame" }, [
        el("div", { className: "poster-canvas" }, [
          el("div", {
            className: "poster-silhouette",
            html: getSilhouetteSvg(section.silhouette || "sentinel", theme.from, theme.to),
          }),
          highlights.length
            ? el(
                "div",
                { className: "poster-stats-bar" },
                highlights.map((h) =>
                  el("div", { className: "hero-stat" }, [
                    el("span", { className: "hero-stat-val", text: h.value }),
                    el("span", { className: "hero-stat-label", text: h.label }),
                  ])
                )
              )
            : null,
        ]),
      ])
    );

    return el("div", { className: "hero-wrapper" }, [
      el("div", { className: "hero-backdrop-glow", "aria-hidden": "true" }),
      el("div", { className: "section-inner" }, [
        el("div", { className: "hero-grid" }, [
          el("div", { className: "hero-copy" }, [
            isNonEmpty(item.kicker) ? el("p", { className: "section-kicker", text: item.kicker }) : null,
            isNonEmpty(item.name) ? el("h1", { className: "hero-name", text: item.name }) : null,
            isNonEmpty(item.role) ? el("p", { className: "hero-role", text: item.role }) : null,
            isNonEmpty(item.location)
              ? el("p", { className: "hero-location" }, [
                  el("span", { html: getIcon("mapPin") }),
                  item.location,
                ])
              : null,
            isNonEmpty(item.summary) ? el("p", { className: "hero-summary", text: item.summary }) : null,
            actions.length ? el("div", { className: "hero-actions" }, actions) : null,
            quickLinks.length ? el("div", { className: "hero-quick-links" }, quickLinks) : null,
          ]),
          posterCard,
        ]),
      ]),
    ]);
  }

  function renderTextSection(section) {
    const valid = section.items.filter((i) => i && (isNonEmpty(i.heading) || isNonEmpty(i.body)));
    if (!valid.length) return null;

    return el(
      "div",
      { className: "text-layout" },
      valid.map((item) => {
        const meta = (Array.isArray(item.meta) ? item.meta : []).filter(
          (m) => m && isNonEmpty(m.label) && isNonEmpty(m.value)
        );
        return withGlare(
          el("article", { className: "metal-panel text-panel reveal-item" }, [
            isNonEmpty(item.heading) ? el("h3", { className: "text-heading", text: item.heading }) : null,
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
    const valid = section.items.filter((i) => i && (isNonEmpty(i.title) || isNonEmpty(i.description)));
    if (!valid.length) return null;

    return el(
      "div",
      { className: "timeline-list" },
      valid.map((item) =>
        el("article", { className: "metal-panel timeline-item reveal-item" }, [
          el("span", { className: "timeline-node", "aria-hidden": "true" }),
          el("div", { className: "timeline-top" }, [
            el("div", {}, [
              isNonEmpty(item.title) ? el("h3", { className: "timeline-title", text: item.title }) : null,
              isNonEmpty(item.organization) ? el("p", { className: "timeline-org", text: item.organization }) : null,
            ]),
            isNonEmpty(item.period) || isNonEmpty(item.badge)
              ? el("div", { className: "timeline-pills" }, [
                  isNonEmpty(item.period) ? el("span", { className: "timeline-period", text: item.period }) : null,
                  isNonEmpty(item.badge) ? el("span", { className: "timeline-badge", text: item.badge }) : null,
                ])
              : null,
          ]),
          isNonEmpty(item.description) ? el("p", { className: "timeline-desc", text: item.description }) : null,
          buildTags(item.tags),
        ])
      )
    );
  }

  function renderCardsSection(section) {
    const valid = section.items.filter((i) => i && (isNonEmpty(i.title) || isNonEmpty(i.description)));
    if (!valid.length) return null;

    const opts = section.layoutOptions || {};
    const enableFilters = opts.enableFilters !== false;
    const initialCount = Number(opts.initialCount || DATA.meta.defaultShowMoreCount || 6);
    const colsClass = opts.columns === 2 ? "cards-grid cols-2" : "cards-grid";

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
            className: "metal-panel card-item reveal-item",
            "data-tags": (item.tags || []).map((t) => String(t).trim()).join("||"),
          },
          [
            isNonEmpty(item.date) || isNonEmpty(item.highlight)
              ? el("div", { className: "card-top" }, [
                  isNonEmpty(item.date) ? el("span", { className: "card-date", text: item.date }) : el("span"),
                  isNonEmpty(item.highlight)
                    ? el("span", { className: "card-highlight", text: item.highlight })
                    : null,
                ])
              : null,
            isNonEmpty(item.title) ? el("h3", { className: "card-title", text: item.title }) : null,
            isNonEmpty(item.subtitle) ? el("p", { className: "card-subtitle", text: item.subtitle }) : null,
            isNonEmpty(item.description) ? el("p", { className: "card-desc", text: item.description }) : null,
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
        return (card.getAttribute("data-tags") || "").split("||").includes(activeTag);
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
        isNonEmpty(item.value) ? el("span", { className: "power-badge-value", text: item.value }) : null,
      ]);

    if (!hasCategories) {
      return el("div", { className: "metal-panel badge-group" }, [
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
        el("div", { className: "metal-panel badge-group reveal-item" }, [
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
          const img = el("img", { src: getSafeUrl(item.image), alt: item.title || "Gallery item", loading: "lazy" });
          img.addEventListener("error", () => {
            img.remove();
            media.appendChild(el("span", { html: getIcon(item.isVideo ? "play" : "external") }));
          });
          media.appendChild(img);
        } else {
          media.appendChild(el("span", { html: getIcon(item.isVideo ? "play" : "external") }));
        }
        if (item.isVideo) media.appendChild(el("span", { className: "gallery-play", html: getIcon("play") }));

        return el(
          "button",
          { type: "button", className: "metal-panel gallery-card reveal-item", onClick: () => openLightbox(item) },
          [
            media,
            el("div", { className: "gallery-meta" }, [
              isNonEmpty(item.title) ? el("h3", { className: "gallery-title", text: item.title }) : null,
              isNonEmpty(item.caption) ? el("p", { className: "gallery-caption", text: item.caption }) : null,
              buildTags(item.tags),
            ]),
          ]
        );
      })
    );
  }

  function renderLinksSection(section) {
    const valid = section.items.filter((i) => i && isNonEmpty(i.label) && getSafeUrl(i.url));
    if (!valid.length) return null;

    return el(
      "div",
      { className: "links-grid" },
      valid.map((item) =>
        withGlare(
          el("a", buildLinkAttrs(item.url, "metal-panel link-tile reveal-item"), [
            el("span", { className: "link-icon-wrap", html: getIcon(item.icon || "external") }),
            el("div", { className: "link-info" }, [
              el("div", { className: "link-label-row" }, [
                el("span", { className: "link-label", text: item.label }),
                isNonEmpty(item.badge) ? el("span", { className: "link-badge", text: item.badge }) : null,
              ]),
              isNonEmpty(item.handle) ? el("span", { className: "link-handle", text: item.handle }) : null,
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
            copyBtn.textContent = "Copied";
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
              el("a", { className: "contact-channel-val", href: `mailto:${item.email}`, text: item.email }),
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

    const infoPanel = el("div", { className: "metal-panel contact-info-panel reveal-item" }, [
      el("div", { className: "contact-channels" }, channels),
      isNonEmpty(item.availabilityNote) ? el("p", { className: "contact-note", text: item.availabilityNote }) : null,
    ]);

    if (!isNonEmpty(item.email)) return infoPanel;

    const status = el("p", { className: "contact-status", role: "status", "aria-live": "polite" });
    const nameInput = el("input", { type: "text", id: "contact-name", required: true, placeholder: "Your name" });
    const subjectInput = el("input", { type: "text", id: "contact-subject", placeholder: "Role / Collaboration inquiry" });
    const msgInput = el("textarea", { id: "contact-msg", required: true, placeholder: "Write a short message..." });

    const form = el(
      "form",
      {
        className: "contact-form",
        onSubmit: (e) => {
          e.preventDefault();
          const subj = encodeURIComponent(
            subjectInput.value.trim() || `Portfolio inquiry from ${nameInput.value.trim()}`
          );
          const body = encodeURIComponent(`Hi,\n\n${msgInput.value.trim()}\n\n— ${nameInput.value.trim()}`);
          window.location.href = `mailto:${item.email}?subject=${subj}&body=${body}`;
          status.textContent = "Opening your email client...";
        },
      },
      [
        el("div", { className: "form-field" }, [el("label", { for: "contact-name", text: "Name" }), nameInput]),
        el("div", { className: "form-field" }, [el("label", { for: "contact-subject", text: "Subject" }), subjectInput]),
        el("div", { className: "form-field" }, [el("label", { for: "contact-msg", text: "Message" }), msgInput]),
        el("button", { type: "submit", className: "btn btn-primary" }, [
          el("span", { html: getIcon("send") }),
          "Send Message",
        ]),
        status,
      ]
    );

    const formPanel = el("div", { className: "metal-panel contact-form-panel reveal-item" }, [form]);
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
      lightboxMedia.appendChild(el("img", { src: getSafeUrl(item.image), alt: item.title || "Preview" }));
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
     BUILD SITE FROM content.js
     ------------------------------------------------------------------------ */
  function buildSite() {
    const meta = DATA.meta || {};
    document.title = meta.siteTitle || "Portfolio";

    const introStamp = document.getElementById("intro-stamp");
    const introTitle = document.getElementById("intro-title");
    const introSubtitle = document.getElementById("intro-subtitle");
    if (introStamp) introStamp.textContent = meta.introStamp || "PORTFOLIO";
    if (introTitle) introTitle.textContent = meta.introTitle || meta.brandName || "Portfolio";
    if (introSubtitle) introSubtitle.textContent = meta.introSubtitle || "";

    const brandMark = document.getElementById("brand-mark");
    const brandText = document.getElementById("brand-text");
    if (brandMark) brandMark.textContent = meta.brandInitials || "PF";
    if (brandText) brandText.textContent = meta.brandName || "Portfolio";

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

      const bgSilhouette =
        section.type !== "hero" && section.silhouette && section.silhouette !== "none"
          ? el("div", {
              className: "section-silhouette-bg",
              "aria-hidden": "true",
              html: getSilhouetteSvg(section.silhouette, theme.from, theme.to),
            })
          : null;

      const sectionEl = el(
        "section",
        {
          id: section.id,
          className: `portfolio-section section-${section.type}`,
          style: {
            "--sec-from": theme.from,
            "--sec-to": theme.to,
            "--sec-glow": theme.glow,
          },
        },
        section.type === "hero"
          ? [bodyNode]
          : [bgSilhouette, el("div", { className: "section-inner" }, [buildSectionHeader(section), bodyNode])]
      );

      main.appendChild(sectionEl);
      state.renderedSections.push({ section, element: sectionEl, theme });

      const navLink = el("a", {
        className: "nav-link",
        href: `#${section.id}`,
        text: section.navLabel || section.title || section.id,
        "data-target": section.id,
      });
      navList.appendChild(el("li", {}, [navLink]));
    });

    if (state.renderedSections.length) setRootTheme(state.renderedSections[0].theme);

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
      footerInner.appendChild(el("a", { className: "footer-top-btn", href: "#hero", text: "Back to Top ↑" }));
    }
  }

  /* --------------------------------------------------------------------------
     NAVIGATION & SCROLL-SPY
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
      header?.classList.toggle("is-scrolled", scrollTop > 20);
    };

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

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
     SUBTLE 3D METAL TILT & SHEEN
     ------------------------------------------------------------------------ */
  function setupTilt() {
    if (REDUCED_MOTION) return;
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * 6;
        const rotX = (0.5 - py) * 6;
        card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-2px)`;
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* --------------------------------------------------------------------------
     ATMOSPHERIC CINEMA EMBERS & DUST MOTES (subtle, executive mood)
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

    const count = Math.min(28, Math.max(12, Math.floor(w / 56)));
    state.particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.14 - Math.random() * 0.3,
      r: 0.8 + Math.random() * 1.6,
      alpha: 0.1 + Math.random() * 0.28,
      useTo: Math.random() > 0.55,
    }));

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      state.particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -6) {
          p.y = h + 6;
          p.x = Math.random() * w;
        }
        if (p.x < -6) p.x = w + 6;
        if (p.x > w + 6) p.x = -6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.useTo ? state.activeTheme.to : state.activeTheme.from;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    tick();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(rafId);
      else tick();
    });
  }

  /* --------------------------------------------------------------------------
     CINEMATIC SHUTTER INTRO (< 1.5s) & GSAP SCROLL CHOREOGRAPHY
     ------------------------------------------------------------------------ */
  function runAnimations() {
    const intro = document.getElementById("intro-overlay");
    if (REDUCED_MOTION || !intro) {
      intro?.classList.add("is-hidden");
      return;
    }

    if (!HAS_GSAP) {
      setTimeout(() => intro.classList.add("is-hidden"), 500);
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

    tl.from(".intro-center > *", {
      y: 14,
      opacity: 0,
      duration: 0.34,
      stagger: 0.05,
      ease: "power2.out",
    })
      .to(".intro-center", { opacity: 0, scale: 1.04, duration: 0.28, delay: 0.28, ease: "power2.in" })
      .to(".intro-shutter-top", { yPercent: -102, duration: 0.56, ease: "power4.inOut" }, "-=0.06")
      .to(".intro-shutter-bottom", { yPercent: 102, duration: 0.56, ease: "power4.inOut" }, "<");

    // Hero staggered reveal
    gsap.from(".hero-copy > *", {
      y: 22,
      opacity: 0,
      duration: 0.72,
      stagger: 0.07,
      delay: 0.78,
      ease: "power3.out",
    });
    gsap.from(".poster-frame", {
      y: 28,
      scale: 0.96,
      opacity: 0,
      duration: 0.9,
      delay: 0.85,
      ease: "power3.out",
    });

    if (!HAS_SCROLLTRIGGER) return;

    // Subtle parallax drift on hero poster silhouette
    gsap.to(".poster-silhouette", {
      y: -24,
      ease: "none",
      scrollTrigger: {
        trigger: ".section-hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Parallax & soft reveal on every section silhouette & content panel
    state.renderedSections.forEach(({ element }) => {
      if (element.classList.contains("section-hero")) return;

      const sil = element.querySelector(".section-silhouette-bg");
      if (sil) {
        gsap.fromTo(
          sil,
          { y: 36 },
          {
            y: -36,
            ease: "none",
            scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }

      const header = element.querySelector(".section-header");
      if (header) {
        gsap.from(header, {
          y: 20,
          opacity: 0,
          duration: 0.58,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 84%", once: true },
        });
      }

      const items = element.querySelectorAll(".reveal-item");
      if (items.length) {
        gsap.from(items, {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.055,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 80%", once: true },
        });
      }
    });
  }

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
