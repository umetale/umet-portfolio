export interface ToolkitGroup {
  id: string;
  label: string;
  items: string[];
}

export const TOOLKIT_GROUPS: ToolkitGroup[] = [
  {
    id: "design",
    label: "Design",
    items: ["Product design", "UX research", "Design systems", "Design tokens", "Prototyping"],
  },
  {
    id: "tools",
    label: "Tools",
    items: ["Figma", "Figma plugin dev", "FigJam"],
  },
  {
    id: "built",
    label: "Built",
    items: ["TokenBridge — Figma plugin", "Tonalis — OKLCH color workbench"],
  },
  {
    id: "also",
    label: "Also into",
    items: ["AI alignment", "ML safety", "Full-stack dev"],
  },
];
