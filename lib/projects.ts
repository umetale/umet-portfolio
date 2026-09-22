export interface Project {
  id: string;
  title: string;
  year: string;
  tag: string;
  description: string;
  href?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "nepconn",
    title: "NEPCONN",
    year: "2026",
    tag: "Ride-hailing · Product design",
    description:
      "A ride-sharing app built for Nepal's roads and traffic patterns, from booking flow through driver matching and fare transparency.",
    href: "https://umetale.myportfolio.com/nepconn-ride-sharing-app",
  },
  {
    id: "ledgercore",
    title: "LedgerCore",
    year: "2025",
    tag: "SaaS · Design system",
    description:
      "A Nepal-focused ERP and accounting platform at Sireto. Restructured the Sales/Purchases/Inventory navigation and shaped twelve accounting modules end to end.",
  },
  {
    id: "egards",
    title: "Egards",
    year: "2025",
    tag: "Case management · UX",
    description:
      "UX for a Dutch case management product — an updates panel redesign, case action modals, and the workflow gates that keep casework moving.",
    href: "https://egards.nl",
  },
  {
    id: "hscode",
    title: "HSCode Platform",
    year: "2024",
    tag: "SPA · Applied AI",
    description:
      "A trade-classification tool at Sireto, iterated across confidence scoring, explainable-AI views, side-by-side comparison, and an audit trail.",
  },
  {
    id: "aarawan",
    title: "AarawanTech",
    year: "2024",
    tag: "Corporate site",
    description:
      "Brand-forward web presence for a Kathmandu-based IT company — positioning, structure, and a visual system built to scale with the company.",
    href: "https://umetale.myportfolio.com/aarawantech-a-kathmandu-based-it-company",
  },
  {
    id: "freshway",
    title: "Freshway",
    year: "2024",
    tag: "UX case study",
    description:
      "A grocery-delivery app rebuilt around a clearer path from browsing to checkout, grounded in a full UX research pass.",
    href: "https://umetale.myportfolio.com/freshway-app-ux-casestudy-1",
  },
];
