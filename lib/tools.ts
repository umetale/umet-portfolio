export type ToolId =
  | "move"
  | "hand"
  | "zoom"
  | "frame"
  | "rect"
  | "ellipse"
  | "pen"
  | "pencil"
  | "text"
  | "comment";

export interface ToolDef {
  id: ToolId;
  label: string;
  shortcut: string;
  /** CSS cursor (or a class from globals.css when it starts with "."). */
  cursor: string;
}

export const TOOLS: Record<ToolId, ToolDef> = {
  move: { id: "move", label: "Move", shortcut: "V", cursor: "default" },
  hand: { id: "hand", label: "Hand tool", shortcut: "H", cursor: "grab" },
  zoom: { id: "zoom", label: "Zoom", shortcut: "Z", cursor: "zoom-in" },
  frame: { id: "frame", label: "Frame", shortcut: "F", cursor: "crosshair" },
  rect: { id: "rect", label: "Rectangle", shortcut: "R", cursor: "crosshair" },
  ellipse: { id: "ellipse", label: "Ellipse", shortcut: "O", cursor: "crosshair" },
  pen: { id: "pen", label: "Pen", shortcut: "P", cursor: ".cursor-pen" },
  pencil: { id: "pencil", label: "Pencil", shortcut: "⇧P", cursor: ".cursor-pen" },
  text: { id: "text", label: "Text", shortcut: "T", cursor: "text" },
  comment: { id: "comment", label: "Add comment", shortcut: "C", cursor: ".cursor-comment" },
};

// Toolbar groups mirror Figma's: the first tool is each group's default,
// the rest live in the group's flyout.
export const TOOL_GROUPS: ToolId[][] = [
  ["move", "hand", "zoom"],
  ["frame"],
  ["rect", "ellipse"],
  ["pen", "pencil"],
  ["text"],
  ["comment"],
];

export const DRAWING_TOOLS: ToolId[] = ["frame", "rect", "ellipse", "pen", "pencil"];

export function toolForKey(key: string, shift: boolean): ToolId | null {
  const k = key.toLowerCase();
  if (k === "p") return shift ? "pencil" : "pen";
  const map: Record<string, ToolId> = {
    v: "move",
    h: "hand",
    z: "zoom",
    f: "frame",
    r: "rect",
    o: "ellipse",
    t: "text",
    c: "comment",
  };
  return map[k] ?? null;
}
