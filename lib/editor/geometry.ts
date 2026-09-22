import type { Point, Rect } from "./types";

export const BASE_WIDTH = 1160;
export const ZOOM_MIN = 0.1;
export const ZOOM_MAX = 4;
export const ZOOM_PRESETS = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4];

/** Empty canvas around the paper, in screen px, so you can scroll past its edges. */
export const GUTTER_X = 160;
export const GUTTER_TOP = 96;
export const GUTTER_BOTTOM = 240;

export interface Viewport {
  width: number;
  height: number;
}

export interface CanvasLayout {
  /** Scrollable content size. */
  spacerW: number;
  spacerH: number;
  /** Where the (scaled) paper sits inside the scrollable content. */
  paperLeft: number;
  paperTop: number;
}

export function computeLayout(viewport: Viewport, zoom: number, paperHeight: number): CanvasLayout {
  const scaledW = BASE_WIDTH * zoom;
  const scaledH = paperHeight * zoom;
  const spacerW = Math.max(viewport.width, scaledW + GUTTER_X * 2);
  const spacerH = Math.max(viewport.height, scaledH + GUTTER_TOP + GUTTER_BOTTOM);
  return {
    spacerW,
    spacerH,
    paperLeft: Math.round((spacerW - scaledW) / 2),
    paperTop: GUTTER_TOP,
  };
}

export function stepZoom(zoom: number, dir: 1 | -1): number {
  const factor = 1.25;
  const next = dir > 0 ? zoom * factor : zoom / factor;
  return clampZoom(Math.round(next * 100) / 100);
}

export function clampZoom(z: number) {
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z));
}

export function docToScreen(p: Point, offset: Point, zoom: number): Point {
  return { x: offset.x + p.x * zoom, y: offset.y + p.y * zoom };
}

export function screenToDoc(p: Point, offset: Point, zoom: number): Point {
  return { x: (p.x - offset.x) / zoom, y: (p.y - offset.y) / zoom };
}

export function rectToScreen(r: Rect, offset: Point, zoom: number): Rect {
  return { x: offset.x + r.x * zoom, y: offset.y + r.y * zoom, w: r.w * zoom, h: r.h * zoom };
}

export function fmt(n: number) {
  return Math.round(n).toString();
}
