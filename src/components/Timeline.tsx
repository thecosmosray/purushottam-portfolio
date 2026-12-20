import { EXPERIENCE_ROLES } from "@/data/portfolio";

export function Timeline() {
  return (
    <section id="timeline" className="scroll-mt-24 space-y-8">
      <div>
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FCD116]">
          04 · Experience
        </p>
        <h2 className="mt-2 font-sans text-3xl font-black tracking-tight text-[#F4F3EF] sm:text-4xl">
          Where I&apos;ve Worked
        </h2>
      </div>

      <div className="space-y-4">
        {EXPERIENCE_ROLES.map((item) => (
          <div
            key={`${item.company}-${item.period}`}
            className="rounded-2xl border border-white/10 bg-[#151518] p-6"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="font-sans text-xl font-bold text-[#F4F3EF]">
                  {item.company}
                </h3>
                <p className="mt-0.5 font-mono text-xs font-semibold text-[#FCD116]">
                  {item.role}
                </p>
              </div>
              <div className="font-mono text-xs text-zinc-300 sm:text-right">
                <div>{item.period}</div>
                <div className="text-zinc-400">{item.location}</div>
              </div>
            </div>

            <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
              {item.summary}
            </p>

            {item.projects && (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.projects.map((proj) => (
                  <span
                    key={proj}
                    className="rounded-md border border-white/10 bg-[#111111] px-2.5 py-1 font-mono text-xs text-zinc-300"
                  >
                    {proj}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
