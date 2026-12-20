import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { FEATURED_OPEN_SOURCE, PROFILE } from "@/data/portfolio";

export function OpenSourceGrid() {
  const proj = FEATURED_OPEN_SOURCE;

  return (
    <section
      id="opensource"
      className="scroll-mt-24 border-b border-white/10 bg-[#141416] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FCD116]">
            02 · Open-Source &amp; Lab Builds
          </p>
          <h2 className="mt-2 font-sans text-3xl font-black tracking-tight text-[#F4F3EF] sm:text-4xl">
            Public Code &amp; Decentralized Systems
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#111111] p-6 transition-all hover:border-[#FCD116]">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#FCD116]">
                  <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {proj.language}
                </span>
                <span className="text-zinc-400">{proj.year}</span>
              </div>

              <div>
                <h3 className="font-sans text-xl font-bold text-[#F4F3EF] group-hover:text-[#FCD116] transition-colors">
                  {proj.name}
                </h3>
                <p className="text-xs font-mono text-zinc-400 mt-0.5">
                  {proj.tagline}
                </p>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed">
                {proj.description}
              </p>
            </div>

            <div className="mt-5 space-y-4 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {proj.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded bg-white/[0.08] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <a
                href={proj.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#F4F3EF] hover:text-[#FCD116] transition-colors min-h-[44px]"
              >
                View Source
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-xl border border-dashed border-white/20 bg-[#111111]/60 p-6 transition-all hover:border-[#FCD116] hover:bg-[#111111]"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono text-xs text-zinc-400">
                <span className="inline-flex items-center gap-2 text-[#FCD116]">
                  <GitHubIcon className="h-4 w-4" />
                  github.com/thecosmosray
                </span>
                <ArrowUpRight className="h-4 w-4 group-hover:text-[#FCD116] transition-colors" aria-hidden="true" />
              </div>

              <h3 className="font-sans text-xl font-bold text-[#F4F3EF] group-hover:text-[#FCD116] transition-colors">
                Explore more on GitHub
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Browse additional experiments, Rust canisters, and TypeScript
                prototypes across my public repositories.
              </p>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4 font-mono text-xs font-bold text-[#FCD116]">
              Explore more on GitHub ↗
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
