import { CERTIFICATIONS, EDUCATION, SKILL_GROUPS } from "@/data/portfolio";

export function SkillsAndCredentials() {
  return (
    <section id="skills" className="scroll-mt-24 space-y-12">
      <div>
        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FCD116]">
          05 · Stack &amp; Credentials
        </p>
        <h2 className="mt-2 font-sans text-3xl font-black tracking-tight text-[#F4F3EF] sm:text-4xl">
          Tools &amp; Education
        </h2>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category} className="space-y-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#FCD116]">
              {group.category}
            </h3>
            <p className="text-sm text-zinc-200 leading-relaxed">
              {group.items.join(" · ")}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-8 border-t border-white/10 pt-10">
        <div className="space-y-4">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#FCD116]">
            Education
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-xl border border-white/10 bg-[#151518] p-5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-[#F4F3EF]">
                    {edu.degree}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#FCD116]">
                    {edu.detail}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2 text-xs text-zinc-300">
                  <span>{edu.institution}</span>
                  <span className="font-mono text-zinc-400">{edu.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#FCD116]">
            Certifications &amp; Achievements
          </h3>
          <ul className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#151518] px-5">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert} className="py-3.5 text-sm text-zinc-200">
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
