"use client";

import { useMemo } from "react";

export const RULER_THICKNESS = 20;

export function RulerCorner({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`border-b border-r border-border bg-menu ${className}`}
      style={{ width: RULER_THICKNESS, height: RULER_THICKNESS }}
    />
  );
}

interface RulerProps {
  orientation: "horizontal" | "vertical";
  /** Rendered length of the ruler bar, in screen px. */
  lengthPx: number;
  /** Screen px per document unit (the zoom). */
  scale: number;
  /** Where document-unit 0 falls, in screen px relative to the bar's own start. */
  originPx: number;
  /** Highlighted range (the selection's extent on this axis), in document units. */
  band?: { start: number; end: number } | null;
}

const STEPS = [5, 10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000];

// Figma-style ruler: fixed to the canvas viewport, infinite in both directions,
// tick density adapts to the zoom, and the selection's extent is highlighted.
export default function Ruler({ orientation, lengthPx, scale, originPx, band }: RulerProps) {
  const isH = orientation === "horizontal";

  const { ticks, major } = useMemo(() => {
    if (scale <= 0 || lengthPx <= 0) return { ticks: [], major: 100 };
    const major = STEPS.find((s) => s * scale >= 72) ?? STEPS[STEPS.length - 1];
    const minor = major / 5;
    const start = Math.floor((0 - originPx) / scale / minor) * minor;
    const end = Math.ceil((lengthPx - originPx) / scale / minor) * minor;
    const out: { u: number; pos: number; isMajor: boolean }[] = [];
    for (let u = start; u <= end; u += minor) {
      const rounded = Math.round(u * 1000) / 1000;
      out.push({ u: rounded, pos: originPx + rounded * scale, isMajor: Math.abs(rounded % major) < 1e-6 });
    }
    return { ticks: out, major };
  }, [scale, originPx, lengthPx]);

  const bandStart = band ? originPx + band.start * scale : 0;
  const bandEnd = band ? originPx + band.end * scale : 0;

  return (
    <div
      aria-hidden
      className={`relative h-full w-full select-none overflow-hidden bg-menu ${
        isH ? "border-b border-border" : "border-r border-border"
      }`}
    >
      {band && (
        <div
          className="absolute bg-accent/[0.14]"
          style={
            isH
              ? { left: bandStart, top: 0, width: Math.max(0, bandEnd - bandStart), height: "100%" }
              : { top: bandStart, left: 0, height: Math.max(0, bandEnd - bandStart), width: "100%" }
          }
        />
      )}

      {ticks.map((t) => (
        <div
          key={t.u}
          className={`absolute ${t.isMajor ? "bg-chrome-dim/70" : "bg-chrome-dim/35"}`}
          style={
            isH
              ? { left: t.pos, bottom: 0, width: 1, height: t.isMajor ? 8 : 4 }
              : { top: t.pos, right: 0, height: 1, width: t.isMajor ? 8 : 4 }
          }
        />
      ))}

      {ticks
        .filter((t) => t.isMajor)
        // Regular numbers step aside for the band's own labels.
        .filter((t) => !band || (Math.abs(t.pos - bandStart) > 30 && Math.abs(t.pos - bandEnd) > 30))
        .map((t) => {
          const inBand = band && t.u >= band.start && t.u <= band.end;
          return (
            <span
              key={`l${t.u}`}
              className={`absolute whitespace-nowrap font-sans text-[9px] leading-none ${
                inBand ? "text-accent/70" : "text-chrome-dim"
              }`}
              style={
                isH
                  ? { left: t.pos + 3, top: 3 }
                  : { top: t.pos + 3, left: 3, writingMode: "vertical-rl", transform: "rotate(180deg)" }
              }
            >
              {t.u}
            </span>
          );
        })}

      {band && (
        <>
          <BandLabel pos={bandStart} value={band.start} isH={isH} align="start" outside={bandEnd - bandStart < 64} />
          <BandLabel pos={bandEnd} value={band.end} isH={isH} align="end" outside={bandEnd - bandStart < 64} />
        </>
      )}
      <span className="sr-only">{major}</span>
    </div>
  );
}

// Labels sit inside the band's ends; when the band is too short for both,
// they flip to the outside so they never collide.
function BandLabel({
  pos,
  value,
  isH,
  align,
  outside,
}: {
  pos: number;
  value: number;
  isH: boolean;
  align: "start" | "end";
  outside: boolean;
}) {
  const text = Math.round(value).toString();
  const inward = align === "start" ? !outside : outside;
  const style: React.CSSProperties = isH
    ? { left: pos, top: 3, transform: inward ? "translateX(3px)" : "translateX(calc(-100% - 3px))" }
    : {
        top: pos,
        left: 3,
        writingMode: "vertical-rl",
        transform: inward ? "rotate(180deg) translateY(-3px)" : "rotate(180deg) translateY(calc(100% + 3px))",
      };
  return (
    <span
      className="absolute whitespace-nowrap rounded-[2px] bg-menu px-0.5 font-sans text-[9px] font-semibold leading-none text-accent"
      style={style}
    >
      {text}
    </span>
  );
}
