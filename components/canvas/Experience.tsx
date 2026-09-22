import { ROLES, EDUCATION } from "@/lib/experience";

export default function Experience() {
  return (
    <div className="border-t border-ink/10 px-8 py-16 sm:px-14 md:px-20">
      <div className="grid gap-8 md:grid-cols-[160px_1fr] md:gap-14">
        <span className="font-mono text-[12px] text-inkSoft">02 — Experience</span>

        <div className="max-w-2xl">
          <ul className="space-y-8">
            {ROLES.map((role) => (
              <li
                key={role.id}
                data-layer-id={`experience.${role.id}`}
                className="border-b border-ink/10 pb-8 last:border-0 last:pb-0"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-[18px] font-semibold text-ink">
                    {role.title}
                  </h3>
                  <span className="font-mono text-[11.5px] text-inkSoft">{role.period}</span>
                </div>
                <p className="mt-0.5 text-[13.5px] font-medium text-inkSoft">{role.org}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-inkSoft">
                  {role.description}
                </p>
              </li>
            ))}
          </ul>

          <div
            data-layer-id="experience.education"
            className="mt-8 rounded-lg border border-ink/10 bg-ink/[0.03] px-5 py-4"
          >
            <p className="text-[13.5px] font-medium text-ink">
              {EDUCATION.degree} — {EDUCATION.school}
            </p>
            <p className="mt-1 text-[12.5px] text-inkSoft">
              {EDUCATION.year} · {EDUCATION.note}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
