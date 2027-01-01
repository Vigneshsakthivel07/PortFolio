export type SectionType =
  | "hero"
  | "text"
  | "timeline"
  | "cards"
  | "badges"
  | "gallery"
  | "links"
  | "contact";

export type FxMode =
  | "reactor"
  | "aurora"
  | "lightning"
  | "kinetic"
  | "mandala"
  | "photon"
  | "steel";

export type PowerSymbolType =
  | "reactor"
  | "mandala"
  | "bolt"
  | "horns"
  | "kinetic"
  | "starburst"
  | "starshield"
  | "gem";

export type SilhouetteType =
  | "sentinel"
  | "architect"
  | "striker"
  | "guardian"
  | "monolith"
  | "none";

export type ThemeKey =
  | "reactor"
  | "trickster"
  | "storm"
  | "panther"
  | "mystic"
  | "photon"
  | "vanguard"
  | "space"
  | "mind"
  | "reality"
  | "power"
  | "time"
  | "soul";

export type IconName =
  | "github"
  | "linkedin"
  | "code"
  | "trophy"
  | "mail"
  | "phone"
  | "mapPin"
  | "download"
  | "external"
  | "arrowDown"
  | "play";

export interface ThemePreset {
  key: ThemeKey;
  name: string;
  group: "Power" | "Gem";
  from: string;
  to: string;
  mid: string;
  glow: string;
  fx: FxMode;
  symbol: PowerSymbolType;
}

export interface ActionLink {
  label: string;
  url: string;
  icon?: IconName;
}

export interface HighlightMetric {
  label: string;
  value: string;
}

export interface HeroItem {
  kicker?: string;
  name: string;
  role?: string;
  location?: string;
  summary?: string;
  primaryAction?: ActionLink;
  secondaryAction?: ActionLink;
  highlights?: HighlightMetric[];
  quickLinks?: ActionLink[];
}

export interface TextItem {
  heading?: string;
  body?: string;
  tags?: string[];
  meta?: { label: string; value: string }[];
}

export interface TimelineItem {
  title: string;
  organization?: string;
  period?: string;
  badge?: string;
  description?: string;
  tags?: string[];
}

export interface CardItem {
  title: string;
  date?: string;
  subtitle?: string;
  description?: string;
  highlight?: string;
  tags?: string[];
  links?: ActionLink[];
}

export interface BadgeItem {
  label: string;
  category?: string;
  value?: string;
}

export interface GalleryItem {
  title: string;
  caption?: string;
  image?: string;
  url?: string;
  isVideo?: boolean;
  tags?: string[];
}

export interface ProfileLinkItem {
  label: string;
  handle?: string;
  badge?: string;
  url: string;
  icon?: IconName;
}

export interface ContactItem {
  email?: string;
  phone?: string;
  location?: string;
  availabilityNote?: string;
}

export type SectionItem =
  | HeroItem
  | TextItem
  | TimelineItem
  | CardItem
  | BadgeItem
  | GalleryItem
  | ProfileLinkItem
  | ContactItem;

export interface LayoutOptions {
  enableFilters?: boolean;
  initialCount?: number;
  columns?: 2 | 3;
}

export interface PortfolioSection<T = SectionItem> {
  id: string;
  navLabel?: string;
  kicker?: string;
  title?: string;
  subtitle?: string;
  type: SectionType;
  theme: ThemeKey;
  silhouette?: SilhouetteType;
  visible: boolean;
  layoutOptions?: LayoutOptions;
  items: T[];
}

export interface PortfolioData {
  meta: {
    siteTitle: string;
    brandName: string;
    brandInitials: string;
    introStamp: string;
    introTitle: string;
    introSubtitle: string;
    footerTagline: string;
    copyrightName: string;
    defaultShowMoreCount: number;
  };
  themes: Record<ThemeKey, ThemePreset>;
  gemKeys: ThemeKey[];
  sections: PortfolioSection[];
}
