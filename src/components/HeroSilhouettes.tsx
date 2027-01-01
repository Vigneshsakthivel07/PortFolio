import type { SilhouetteType } from "../types/portfolio";

interface HeroSilhouetteProps {
  type: SilhouetteType;
  from: string;
  to: string;
  className?: string;
}

/**
 * Anonymous, original male hero shadow silhouettes strictly for background atmosphere.
 * No copyrighted Marvel characters or logos.
 */
export function HeroSilhouette({ type, from, to, className = "" }: HeroSilhouetteProps) {
  if (type === "none") return null;
  const uid = `sil-${type}-${from.replace("#", "")}`;

  return (
    <svg
      viewBox="0 0 400 490"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={from} stopOpacity="0.95" />
          <stop offset="55%" stopColor={to} stopOpacity="0.72" />
          <stop offset="100%" stopColor={from} stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="32%" r="52%">
          <stop offset="0%" stopColor={from} stopOpacity="0.48" />
          <stop offset="65%" stopColor={to} stopOpacity="0.14" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-body`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0d0f18" />
          <stop offset="65%" stopColor="#06070c" />
          <stop offset="100%" stopColor="#030407" />
        </linearGradient>
      </defs>

      {type === "sentinel" && (
        <>
          <circle cx="200" cy="175" r="145" fill={`url(#${uid}-halo)`} />
          <path
            d="M142,155 C106,210 72,320 56,490 L344,490 C328,325 292,212 258,155 Z"
            fill="#07080d"
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.4"
            opacity="0.9"
          />
          <path
            d="M200,72 C218,72 230,86 230,104 C230,119 221,131 212,136 L216,148 C248,156 278,172 288,196 L298,274 C300,288 286,294 278,284 L264,228 L254,308 L266,490 L220,490 L205,342 L195,342 L180,490 L134,490 L146,308 L136,228 L122,284 C114,294 100,288 102,274 L112,196 C122,172 152,156 184,148 L188,136 C179,131 170,119 170,104 C170,86 182,72 200,72 Z"
            fill={`url(#${uid}-body)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M126,184 C146,164 170,154 188,149 M212,149 C230,154 254,164 274,184"
            stroke={to}
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.85"
          />
        </>
      )}

      {type === "architect" && (
        <>
          <ellipse cx="220" cy="210" rx="150" ry="165" fill={`url(#${uid}-halo)`} />
          <path
            d="M225,88 C244,88 256,102 254,122 C252,134 244,144 236,149 L244,162 C276,172 302,195 314,234 L334,490 L122,490 L142,248 C154,200 176,176 204,162 L212,149 C203,144 196,133 196,120 C196,100 208,88 225,88 Z"
            fill={`url(#${uid}-body)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="2"
          />
        </>
      )}

      {type === "striker" && (
        <>
          <ellipse cx="215" cy="220" rx="145" ry="155" fill={`url(#${uid}-halo)`} />
          <path
            d="M236,92 C252,92 263,105 262,122 C260,136 250,146 240,151 L246,166 C272,178 294,196 310,226 L332,262 C338,272 325,282 315,274 L282,238 L264,306 L310,490 L262,490 L226,356 L168,490 L118,490 L174,316 L166,242 L116,282 C106,290 95,278 102,268 L146,204 C164,178 188,166 212,158 L216,144 C210,136 208,125 210,114 C212,101 222,92 236,92 Z"
            fill={`url(#${uid}-body)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </>
      )}

      {type === "guardian" && (
        <>
          <circle cx="210" cy="210" r="150" fill={`url(#${uid}-halo)`} />
          <path
            d="M210,80 C227,80 239,93 239,110 C239,124 231,136 222,141 L226,154 C260,164 286,184 294,212 L302,312 C302,324 288,328 282,318 L268,242 L260,330 L270,490 L226,490 L214,352 L206,352 L194,490 L150,490 L160,330 L152,242 L138,318 C132,328 118,324 118,312 L126,212 C134,184 160,164 194,154 L198,141 C189,136 181,124 181,110 C181,93 193,80 210,80 Z"
            fill={`url(#${uid}-body)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </>
      )}

      {type === "monolith" && (
        <>
          <polygon points="118,0 302,0 340,490 80,490" fill={`url(#${uid}-halo)`} opacity="0.52" />
          <path
            d="M210,94 C225,94 236,106 236,122 C236,135 229,146 221,150 L225,164 C252,172 272,190 278,220 L282,328 L256,336 L262,490 L222,490 L213,360 L207,360 L198,490 L158,490 L164,336 L138,328 L142,220 C148,190 168,172 195,164 L199,150 C191,146 184,135 184,122 C184,106 195,94 210,94 Z"
            fill={`url(#${uid}-body)`}
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}
