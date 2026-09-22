export type TrackId = "product" | "web" | "systems";

export interface TimelineItem {
  id: string;
  title: string;
  description: string;
  track: TrackId;
  /** YYYY-MM, inclusive. Placeholder ranges — refine per project. */
  start: string;
  end: string;
  href?: string;
  image: string;
}

export const TRACKS: { id: TrackId; label: string }[] = [
  { id: "product", label: "Product" },
  { id: "web", label: "Web" },
  { id: "systems", label: "Systems & tools" },
];

export const TIMELINE_RANGE = { start: "2023-10", end: "2026-12" };

// Placeholder imagery: seeded Unsplash-sourced photos via picsum.photos, so
// each project keeps the same picture between loads. Swap for real shots.
const img = (seed: string, w = 1600, h = 900) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "freshway",
    title: "Freshway",
    description: "A grocery-delivery app rebuilt around a clearer path from browsing to checkout.",
    track: "product",
    start: "2024-01",
    end: "2024-05",
    href: "https://umetale.myportfolio.com/freshway-app-ux-casestudy-1",
    image: img("umet-freshway"),
  },
  {
    id: "aarawan",
    title: "AarawanTech",
    description: "Brand-forward web presence for a Kathmandu-based IT company.",
    track: "web",
    start: "2024-03",
    end: "2024-08",
    href: "https://umetale.myportfolio.com/aarawantech-a-kathmandu-based-it-company",
    image: img("umet-aarawan"),
  },
  {
    id: "hscode",
    title: "HSCode Platform",
    description: "Trade classification with confidence scoring, explainable-AI views and an audit trail.",
    track: "product",
    start: "2024-06",
    end: "2025-01",
    image: img("umet-hscode"),
  },
  {
    id: "saasbase",
    title: "SaaSBase design system",
    description: "The shared system behind Sireto's product line — tokens, components, patterns.",
    track: "systems",
    start: "2024-09",
    end: "2025-06",
    image: img("umet-saasbase"),
  },
  {
    id: "ledgercore",
    title: "LedgerCore",
    description: "ERP and accounting for Nepal — twelve modules and a restructured navigation.",
    track: "product",
    start: "2025-02",
    end: "2025-10",
    image: img("umet-ledgercore"),
  },
  {
    id: "egards",
    title: "Egards",
    description: "Case management UX — updates panel, action modals and workflow gates.",
    track: "product",
    start: "2025-05",
    end: "2025-12",
    href: "https://egards.nl",
    image: img("umet-egards"),
  },
  {
    id: "tokenbridge",
    title: "TokenBridge",
    description: "A Figma plugin that moves design tokens between files and code.",
    track: "systems",
    start: "2025-08",
    end: "2025-10",
    image: img("umet-tokenbridge"),
  },
  {
    id: "nepconn",
    title: "NEPCONN",
    description: "Ride-hailing for Nepal's roads — booking, driver matching, fare transparency.",
    track: "product",
    start: "2025-11",
    end: "2026-04",
    href: "https://umetale.myportfolio.com/nepconn-ride-sharing-app",
    image: img("umet-nepconn"),
  },
  {
    id: "tonalis",
    title: "Tonalis",
    description: "An OKLCH color workbench for building accessible palettes.",
    track: "systems",
    start: "2026-01",
    end: "2026-03",
    image: img("umet-tonalis"),
  },
  {
    id: "drepid",
    title: "drepID",
    description: "Decentralized voting product at Sireto — lead designer, in progress.",
    track: "product",
    start: "2026-03",
    end: "2026-09",
    image: img("umet-drepid"),
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function absMonths(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
}

/** Months since the timeline's start. */
export function monthsSinceStart(ym: string) {
  return absMonths(ym) - absMonths(TIMELINE_RANGE.start);
}

export function totalMonths() {
  return absMonths(TIMELINE_RANGE.end) - absMonths(TIMELINE_RANGE.start) + 1;
}

/** Is month `m` (since the timeline start) the January of some year? */
export function isYearStart(m: number) {
  return (absMonths(TIMELINE_RANGE.start) + m) % 12 === 0;
}

export function formatMonth(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

export function yearsInRange(): { year: number; atMonth: number }[] {
  const startYear = Number(TIMELINE_RANGE.start.slice(0, 4));
  const endYear = Number(TIMELINE_RANGE.end.slice(0, 4));
  const out: { year: number; atMonth: number }[] = [];
  for (let y = startYear; y <= endYear; y++) {
    const at = monthsSinceStart(`${y}-01`);
    if (at >= 0) out.push({ year: y, atMonth: at });
  }
  return out;
}
