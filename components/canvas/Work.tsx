import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";

export default function Work() {
  return (
    <div id="work" className="scroll-mt-6 border-t border-ink/10 px-8 py-16 sm:px-14 md:px-20">
      <div className="grid gap-8 md:grid-cols-[160px_1fr] md:gap-14">
        <span className="font-mono text-[12px] text-inkSoft">03 — Selected work</span>

        <div className="grid max-w-2xl gap-5 sm:grid-cols-2">
          {PROJECTS.map((project, i) => {
            const Wrapper = project.href ? "a" : "div";
            return (
              <Wrapper
                key={project.id}
                data-layer-id={`work.${project.id}`}
                {...(project.href
                  ? { href: project.href, target: "_blank", rel: "noreferrer" }
                  : {})}
                className="group relative flex flex-col rounded-lg border border-ink/10 bg-white/60 p-5 transition-all hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_14px_30px_-16px_rgba(20,22,26,0.35)]"
              >
                <span className="pointer-events-none absolute -top-2.5 left-4 rounded-full border border-ink/10 bg-paper px-2 py-0.5 font-mono text-[10px] text-inkSoft">
                  Frame {String(i + 1).padStart(2, "0")}
                </span>

                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-[17px] font-semibold text-ink">
                    {project.title}
                  </h3>
                  {project.href && (
                    <ArrowUpRight
                      size={16}
                      className="mt-0.5 shrink-0 text-inkSoft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                    />
                  )}
                </div>

                <div className="mt-1.5 flex items-center gap-2 font-mono text-[11px] text-inkSoft">
                  <span>{project.tag}</span>
                  <span className="text-ink/20">·</span>
                  <span>{project.year}</span>
                </div>

                <p className="mt-3 text-[13.5px] leading-relaxed text-inkSoft">
                  {project.description}
                </p>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </div>
  );
}
