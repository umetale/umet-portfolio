export interface Role {
  id: string;
  org: string;
  title: string;
  period: string;
  description: string;
}

export const ROLES: Role[] = [
  {
    id: "sireto",
    org: "Sireto Technology",
    title: "UI/UX Designer",
    period: "Current · Kathmandu",
    description:
      "Design across Sireto's product line — LedgerCore, Egards, and the HSCode Platform — plus the shared SaaSBase design system. Currently lead designer on drepID, a decentralized voting product.",
  },
  {
    id: "broadway",
    org: "Broadway Infosys",
    title: "UI/UX Instructor",
    period: "Part-time",
    description:
      "Teaches UI/UX design to the next batch of Nepali product designers, from fundamentals through portfolio-ready case studies.",
  },
  {
    id: "studio",
    org: "Independent studio",
    title: "Design + development",
    period: "Alongside the above",
    description:
      "Runs a small studio that pairs design with full-stack development for clients who need both under one roof.",
  },
  {
    id: "earlier",
    org: "Susankya Global · Armis Tech · eXtensoData · CodeGear Themes",
    title: "Earlier design roles",
    period: "Before Sireto",
    description:
      "Five-plus years of UI/UX and product design across agencies and product teams before joining Sireto.",
  },
];

export const EDUCATION = {
  degree: "B.E. Computer Engineering",
  school: "National College of Engineering, Tribhuvan University",
  year: "2021",
  note: "Licensed engineer, Nepal Engineering Council",
};
