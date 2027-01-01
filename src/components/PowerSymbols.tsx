import type { PowerSymbolType } from "../types/portfolio";

interface PowerSymbolProps {
  type: PowerSymbolType;
  from: string;
  to: string;
  className?: string;
}

/**
 * Original geometric power emblems (no copyrighted logos or character art).
 */
export function PowerSymbol({ type, from, to, className = "" }: PowerSymbolProps) {
  const gradId = `sym-${type}-${from.replace("#", "")}-${to.replace("#", "")}`;

  return (
    <svg
      viewBox="0 0 300 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>

      {type === "reactor" && (
        <>
          <circle cx="150" cy="150" r="126" stroke={`url(#${gradId})`} strokeWidth="2" strokeDasharray="14 8" />
          <circle cx="150" cy="150" r="102" stroke={`url(#${gradId})`} strokeWidth="3" />
          <circle cx="150" cy="150" r="76" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeDasharray="6 10" />
          <polygon points="150,224 88,112 212,112" stroke={`url(#${gradId})`} strokeWidth="4" />
          <circle cx="150" cy="150" r="24" stroke={`url(#${gradId})`} strokeWidth="4" />
          <circle cx="150" cy="150" r="8" fill={`url(#${gradId})`} />
        </>
      )}

      {type === "mandala" && (
        <>
          <circle cx="150" cy="150" r="124" stroke={`url(#${gradId})`} strokeWidth="2.5" />
          <circle cx="150" cy="150" r="110" stroke={`url(#${gradId})`} strokeWidth="1" strokeDasharray="4 6" />
          <rect x="66" y="66" width="168" height="168" stroke={`url(#${gradId})`} strokeWidth="2" />
          <rect
            x="66"
            y="66"
            width="168"
            height="168"
            transform="rotate(45 150 150)"
            stroke={`url(#${gradId})`}
            strokeWidth="2"
          />
          <circle cx="150" cy="150" r="56" stroke={`url(#${gradId})`} strokeWidth="2.5" />
          <circle cx="150" cy="150" r="12" stroke={`url(#${gradId})`} strokeWidth="2" />
        </>
      )}

      {type === "bolt" && (
        <>
          <circle cx="150" cy="150" r="122" stroke={`url(#${gradId})`} strokeWidth="1.8" strokeDasharray="10 12" />
          <polygon
            points="168,38 92,158 148,158 128,262 212,134 156,134"
            stroke={`url(#${gradId})`}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="150" cy="150" r="88" stroke={`url(#${gradId})`} strokeWidth="1" opacity="0.5" />
        </>
      )}

      {type === "horns" && (
        <>
          <circle cx="150" cy="150" r="122" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeDasharray="8 8" />
          <path
            d="M90,220 C56,156 68,84 118,46 C96,104 104,154 150,186 C196,154 204,104 182,46 C232,84 244,156 210,220"
            stroke={`url(#${gradId})`}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="150" cy="186" r="18" stroke={`url(#${gradId})`} strokeWidth="2.5" />
        </>
      )}

      {type === "kinetic" && (
        <>
          <circle cx="150" cy="150" r="124" stroke={`url(#${gradId})`} strokeWidth="2" strokeDasharray="22 8" />
          <polygon points="150,42 242,96 242,204 150,258 58,204 58,96" stroke={`url(#${gradId})`} strokeWidth="2.5" />
          <path
            d="M92,118 L150,152 L208,118 M92,154 L150,188 L208,154 M92,190 L150,224 L208,190"
            stroke={`url(#${gradId})`}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {type === "starburst" && (
        <>
          <circle cx="150" cy="150" r="120" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeDasharray="6 8" />
          <polygon
            points="150,30 174,124 270,150 174,176 150,270 126,176 30,150 126,124"
            stroke={`url(#${gradId})`}
            strokeWidth="3"
          />
          <circle cx="150" cy="150" r="34" stroke={`url(#${gradId})`} strokeWidth="2.5" />
        </>
      )}

      {type === "starshield" && (
        <>
          <circle cx="150" cy="150" r="124" stroke={`url(#${gradId})`} strokeWidth="3" />
          <circle cx="150" cy="150" r="98" stroke={`url(#${gradId})`} strokeWidth="2" />
          <circle cx="150" cy="150" r="70" stroke={`url(#${gradId})`} strokeWidth="2.5" />
          <polygon
            points="150,86 168,132 216,134 178,164 191,210 150,182 109,210 122,164 84,134 132,132"
            stroke={`url(#${gradId})`}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </>
      )}

      {type === "gem" && (
        <>
          <circle cx="150" cy="150" r="124" stroke={`url(#${gradId})`} strokeWidth="1.6" strokeDasharray="8 10" />
          <polygon points="150,42 222,102 222,198 150,258 78,198 78,102" stroke={`url(#${gradId})`} strokeWidth="3" />
          <polygon points="150,76 196,118 196,182 150,224 104,182 104,118" stroke={`url(#${gradId})`} strokeWidth="2" />
          <line x1="150" y1="42" x2="150" y2="258" stroke={`url(#${gradId})`} strokeWidth="1.2" opacity="0.6" />
          <line x1="78" y1="102" x2="222" y2="198" stroke={`url(#${gradId})`} strokeWidth="1.2" opacity="0.6" />
          <line x1="222" y1="102" x2="78" y2="198" stroke={`url(#${gradId})`} strokeWidth="1.2" opacity="0.6" />
        </>
      )}
    </svg>
  );
}
