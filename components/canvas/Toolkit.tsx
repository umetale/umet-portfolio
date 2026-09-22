import { TOOLKIT_GROUPS } from "@/lib/toolkit";

export default function Toolkit() {
  return (
    <div className="border-t border-ink/10 px-8 py-16 sm:px-14 md:px-20">
      <div className="grid gap-8 md:grid-cols-[160px_1fr] md:gap-14">
        <span className="font-mono text-[12px] text-inkSoft">04 — Toolkit</span>

        <div className="max-w-2xl space-y-6">
          {TOOLKIT_GROUPS.map((group) => (
            <div key={group.id} data-layer-id={`toolkit.${group.id}`} className="w-fit">
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wide text-inkSoft/70">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((it) => (
                  <span
                    key={it}
                    className="rounded-md border border-ink/[0.12] bg-ink/[0.03] px-3 py-1.5 text-[13px] text-ink transition-colors hover:border-accent/50 hover:bg-accent-bg"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
