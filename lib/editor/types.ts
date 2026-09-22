export interface Point {
  x: number;
  y: number;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type AnnotationKind = "frame" | "rect" | "ellipse" | "path" | "text" | "comment";

interface AnnotationBase {
  id: string;
  kind: AnnotationKind;
  name: string;
  visible: boolean;
  opacity: number;
  /** Page the annotation lives on; older saved data has none and belongs to the first page. */
  page?: string;
}

export interface ShapeAnnotation extends AnnotationBase {
  kind: "frame" | "rect" | "ellipse";
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string | null;
  stroke: string | null;
  strokeWidth: number;
  radius: number;
}

export interface PathAnnotation extends AnnotationBase {
  kind: "path";
  points: Point[];
  stroke: string;
  strokeWidth: number;
}

export interface TextAnnotation extends AnnotationBase {
  kind: "text";
  x: number;
  y: number;
  text: string;
  fontSize: number;
  color: string;
  weight: 400 | 500 | 600;
}

export interface CommentAnnotation extends AnnotationBase {
  kind: "comment";
  x: number;
  y: number;
  text: string;
  author: string;
  createdAt: number;
  resolved: boolean;
}

export type Annotation = ShapeAnnotation | PathAnnotation | TextAnnotation | CommentAnnotation;

/** Something in progress on the canvas: a shape being dragged out, a path being drawn. */
export type Draft =
  | { kind: "frame" | "rect" | "ellipse"; start: Point; current: Point; shift: boolean }
  | { kind: "path"; points: Point[]; cursor: Point | null; freehand: boolean };

export type SelectionKind = "section" | "layer" | "annotation";
