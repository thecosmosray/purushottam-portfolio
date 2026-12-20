import Image from "next/image";
import { ArrowDownRight, FileDown, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

export function SplitHero() {
  return (
    <section
      id="top"
      className="scroll-mt-24 grid min-h-[90vh] lg:grid-cols-2 border-b border-white/10"
    >
      {/* Left Half — Deep Carbon + Crisp Solid Display Typography */}
      <div className="flex flex-col justify-between bg-[#111111] px-6 py-12 sm:px-12 sm:py-16 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#FCD116]">
            <span className="h-2 w-2 rounded-full bg-[#FCD116]" aria-hidden="true" />
            Forward Deployed · Full-Stack
          </span>
          <span className="font-mono text-xs text-zinc-300">
            Pan-India · Open to work
          </span>
        </div>

        <div className="my-10 space-y-6">
          <h1 className="font-sans tracking-tight leading-[1.02]">
            <span className="block text-xl sm:text-2xl font-medium text-zinc-400">
              Hi there, I&apos;m
            </span>
            <span className="block mt-1 text-4xl sm:text-6xl xl:text-[4.25rem] font-black text-[#F4F3EF]">
              {PROFILE.shortName}
            </span>
            <span className="block mt-1 font-serif italic text-3xl sm:text-5xl xl:text-[3.5rem] text-[#FCD116]">
              Forward Deployed Engineer
            </span>
          </h1>

          <p className="max-w-lg text-base sm:text-lg text-zinc-300 leading-relaxed">
            {PROFILE.bio}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FCD116] px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider text-[#111111] hover:bg-[#ffe047] transition-colors min-h-[44px]"
            >
              See My Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Purushottam-Kumar-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider text-[#F4F3EF] hover:border-[#FCD116] hover:text-[#FCD116] transition-colors min-h-[44px]"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Resume PDF
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider text-zinc-200 hover:border-white/35 transition-colors min-h-[44px]"
            >
              <Mail className="h-3.5 w-3.5 text-[#FCD116]" aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 font-mono text-xs text-zinc-300">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#FCD116] transition-colors min-h-[44px]"
          >
            <GitHubIcon className="h-4 w-4" />
            github.com/thecosmosray
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#FCD116] transition-colors min-h-[44px]"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </div>

      {/* Right Half — Vibrant Yellow Block + Tightly Framed Portrait */}
      <div className="flex flex-col justify-between bg-[#FCD116] px-6 py-12 text-[#111111] sm:px-12 sm:py-16 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-wider">
          <span>React · Next.js · TypeScript · Django</span>
          <span>AWS · AI Systems · Production</span>
        </div>

        <div className="my-10 flex flex-col items-center justify-center gap-6">
          <div className="relative h-64 w-64 sm:h-72 sm:w-72 rounded-full border-[5px] border-[#111111] bg-[#111111] shadow-[10px_10px_0px_#111111] overflow-hidden">
            <Image
              src={PROFILE.avatar}
              alt="Purushottam Kumar"
              fill
              priority
              sizes="(max-width: 640px) 256px, 288px"
              className="object-cover object-[50%_18%] scale-125"
            />
          </div>

          <p className="max-w-md text-center font-mono text-xs sm:text-sm font-semibold bg-[#111111] text-[#FCD116] px-4 py-2.5 rounded-lg shadow-[4px_4px_0px_rgba(0,0,0,0.25)]">
            {PROFILE.tagline}
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-3 border-t-2 border-[#111111]/20 pt-5">
          <div>
            <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]/80">
              Contracts → Counterparties
            </dt>
            <dd className="mt-0.5 font-sans text-2xl xl:text-[1.65rem] font-black sm:whitespace-nowrap">
              109 → 36
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]/80">
              AI Extraction Run
            </dt>
            <dd className="mt-0.5 font-sans text-2xl xl:text-[1.65rem] font-black sm:whitespace-nowrap">
              ~4h → 40m
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#111111]/80">
              New Storefront Setup
            </dt>
            <dd className="mt-0.5 font-sans text-2xl xl:text-[1.65rem] font-black sm:whitespace-nowrap">
              0 Code Changes
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
