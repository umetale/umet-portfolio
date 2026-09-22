import { ArrowUpRight } from "lucide-react";

export default function Articles() {
  return (
    <div className="px-8 py-16 sm:px-14 md:px-20">
      <div className="grid gap-8 md:grid-cols-[160px_1fr] md:gap-14">
        <span className="font-mono text-[12px] text-inkSoft">Articles</span>

        <div className="max-w-2xl">
          <h2 className="font-display text-[28px] font-semibold leading-tight text-ink sm:text-[34px]">
            Notes on design, AI alignment and ML safety.
          </h2>
          <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-inkSoft">
            Writing is published on Medium — design process, product thinking, and what I&apos;m learning about
            alignment and safety.
          </p>

          <a
            href="https://medium.com/@iamumetale"
            target="_blank"
            rel="noreferrer"
            data-layer-id="articles.medium"
            className="group mt-8 flex max-w-md flex-col rounded-lg border border-ink/10 bg-white/60 p-5 transition-all hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_14px_30px_-16px_rgba(20,22,26,0.35)]"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-[17px] font-semibold text-ink">Read on Medium</h3>
              <ArrowUpRight
                size={16}
                className="mt-0.5 shrink-0 text-inkSoft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
              />
            </div>
            <div className="mt-1.5 font-mono text-[11px] text-inkSoft">medium.com/@iamumetale</div>
            <p className="mt-3 text-[13.5px] leading-relaxed text-inkSoft">All articles, newest first.</p>
          </a>
        </div>
      </div>
    </div>
  );
}
