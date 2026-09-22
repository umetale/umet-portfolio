import Image from "next/image";
import { GALLERY_ASPECT, SHOTS } from "@/lib/gallery";

// Screenshots scattered like frames on a Figma canvas: each has the frame
// name above, a size badge, and a slight tilt.
export default function WorkGallery() {
  return (
    <div className="border-t border-ink/10 px-8 py-16 sm:px-14 md:px-20">
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <span className="font-mono text-[12px] text-inkSoft">Canvas</span>
        <span className="font-mono text-[11px] text-inkSoft/70">{SHOTS.length} screenshots · placeholder imagery</span>
      </div>

      <div className="relative w-full" style={{ aspectRatio: GALLERY_ASPECT }}>
        {SHOTS.map((s) => (
          <div
            key={s.id}
            className="absolute"
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}%`, transform: `rotate(${s.rot}deg)` }}
          >
            <div className="mb-1.5 flex items-center justify-between gap-2 px-0.5">
              <span className="truncate text-[10.5px] text-inkSoft">{s.name}</span>
              <span className="shrink-0 font-mono text-[9.5px] text-inkSoft/60">
                {s.pw} × {s.ph}
              </span>
            </div>
            <div
              data-layer-id={`gallery.${s.id}`}
              className="relative overflow-hidden rounded-lg bg-ink/5 shadow-[0_18px_40px_-18px_rgba(20,22,26,0.45)] ring-1 ring-ink/10 transition-transform duration-300 hover:-translate-y-1"
              style={{ aspectRatio: `${s.pw} / ${s.ph}` }}
            >
              <Image src={s.image} alt={s.name} fill unoptimized sizes="(max-width: 1160px) 40vw, 480px" className="object-cover" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
