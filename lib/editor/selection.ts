import type { Annotation, Rect, SelectionKind } from "./types";

export interface SelectionInfo {
  id: string;
  kind: SelectionKind;
  name: string;
  /** Human label for the object type ("Frame", "Rectangle", "Text"…). */
  typeLabel: string;
  /** Bounds in document units. */
  rect: Rect;
  annotation?: Annotation;
  element?: HTMLElement | null;
  locked: boolean;
  href?: string;
}

export const ANNOTATION_TYPE_LABEL: Record<Annotation["kind"], string> = {
  frame: "Frame",
  rect: "Rectangle",
  ellipse: "Ellipse",
  path: "Vector",
  text: "Text",
  comment: "Comment",
};
