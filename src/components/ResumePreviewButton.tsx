"use client";

import { useEffect, useState } from "react";
import { ExternalLink, FileText, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ResumePreviewButtonProps {
  className: string;
  iconClassName?: string;
  label?: string;
}

const EXPERIENCE_ITEMS = [
  {
    title: "Contract-Analysis AI Portal — US health-tech start-up (client under NDA)",
    period: "May 2026 – Present",
    stack:
      "React, TypeScript, Django, GraphQL, Celery, PostgreSQL, pydantic-ai, GPT-4o / DeepSeek, Vitest, Playwright",
    bullets: [
      "Led AI document profiles: an LLM turns each contract into a typed, source-cited profile, with retries for provider limits and a save guard so AI never overwrites user edits.",
      "Led the rule-based executive brief that grouped a 109-contract pilot corpus into 36 counterparty relationships, with paging and lazy loading.",
      "Built the extraction grid, chat UI and marketing site; helped cut a ~300-cell extraction from ~4 h to ~40 min.",
    ],
  },
  {
    title: "Multi-Store Storefront — B2B e-commerce for parts retailers (client under NDA)",
    period: "Mar – Apr 2026",
    stack: "Next.js (App Router), React, TypeScript, Tailwind CSS, Jest, CMS and search APIs",
    bullets: [
      "Became main developer after the original developers left; delivered both milestones.",
      "Replaced hardcoded stores with hostname-driven config: a new store is a config folder with zero code changes.",
      "Moved tenant and CMS content to server rendering for correct per-store SEO; built login, filtered listings and cart; fixed the Jest suite.",
    ],
  },
  {
    title: "Invoice & Pricing Platform — trade-supply business (client under NDA)",
    period: "May – Jun 2026",
    stack: "React, TypeScript, Python API, Google Gemini, dbt, GitHub",
    bullets: [
      "Fixed “Select all + Export” silently exporting only loaded rows: designed a backend async export that reuses the list’s filters and supports exclusions.",
      "Traced a Gemini retry-schema bug and validated the fix with dbt; restored clean PRs within 3 days after a repo security incident.",
    ],
  },
  {
    title: "Medicare-Agency CRM — insurance-tech product (client under NDA)",
    period: "Jan – Feb 2026",
    stack: "",
    bullets: [
      "Delivered a 10-area test plan; cleared Sentry noise by handling expected 400/401/403 errors in the UI; added validation that scrolls to the error.",
    ],
  },
];

const SKILL_ROWS = [
  {
    label: "Frontend",
    items: "React.js, Next.js (SSR), TypeScript, JavaScript (ES6+), Redux Toolkit, Tailwind CSS, HTML5/CSS3",
  },
  {
    label: "Backend & Data",
    items: "Python, Django, GraphQL, REST APIs, Celery, PostgreSQL, SQL, Java (OOP)",
  },
  {
    label: "AI",
    items: "LLM integration (pydantic-ai, OpenAI, DeepSeek, Gemini); Cursor, Claude, Copilot",
  },
  {
    label: "Tools & Testing",
    items: "Jest, Vitest, Playwright, Git/GitHub, Docker, Sentry, AWS (Amplify, ECS, S3)",
  },
];

/** Button that opens an in-page modal to preview the resume without forcing a download. */
export function ResumePreviewButton({
  className,
  iconClassName = "h-4 w-4",
  label = "Preview Resume",
}: ResumePreviewButtonProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`${className} cursor-pointer`}
      >
        <FileText className={iconClassName} aria-hidden="true" />
        {label}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#111111] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-[#FCD116]" aria-hidden="true" />
                <h2
                  id="resume-preview-title"
                  className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[#F4F3EF]"
                >
                  Resume Preview — {PROFILE.shortName}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-zinc-200 hover:border-[#FCD116] hover:text-[#FCD116] transition-colors min-h-[36px]"
                >
                  Open PDF
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close resume preview"
                  className="inline-flex items-center justify-center rounded-lg border border-white/20 p-1.5 text-zinc-300 hover:border-white/40 hover:text-white transition-colors cursor-pointer min-h-[36px] min-w-[36px]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-zinc-900/90 p-3 sm:p-6">
              <article className="mx-auto max-w-[780px] rounded-md bg-white px-6 py-7 text-zinc-900 shadow-lg sm:px-10 sm:py-9 font-sans text-[13px] leading-relaxed">
                {/* Header */}
                <header className="border-b border-zinc-200 pb-4">
                  <h3 className="text-2xl sm:text-[26px] font-black tracking-tight text-slate-900">
                    PURUSHOTTAM KUMAR
                  </h3>
                  <p className="mt-0.5 text-sm font-bold text-teal-800">
                    Frontend-Focused Full-Stack Developer | React · Next.js · TypeScript · Django
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-600">
                    Bokaro Steel City, Jharkhand · Open to relocation (Pan-India) · {PROFILE.phone} ·{" "}
                    {PROFILE.email}
                  </p>
                  <p className="text-xs text-zinc-600">
                    linkedin.com/in/purushottam-kumar-52b20132a · github.com/thecosmosray · preetisemwal.in
                  </p>
                </header>

                {/* Summary */}
                <section className="mt-4">
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-teal-800 border-b border-zinc-200 pb-1">
                    Summary
                  </h4>
                  <p className="mt-2 text-zinc-800">
                    Full-stack developer with 1+ year of experience shipping React and Next.js products for
                    client teams in health-tech, e-commerce, insurance-tech and trade supply. Led two
                    AI-backed features end to end (React, Django, LLMs), built a config-driven multi-store
                    Next.js storefront, and was promoted from intern to Associate in 8 months.
                  </p>
                </section>

                {/* Experience */}
                <section className="mt-4">
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-teal-800 border-b border-zinc-200 pb-1">
                    Experience
                  </h4>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-slate-900">
                      CodeArrest Softwares Pvt. Ltd. — Software Developer Associate
                    </p>
                    <span className="text-xs font-semibold text-teal-800">Mar 2026 – Present</span>
                  </div>
                  <p className="text-xs italic text-zinc-600">
                    Promoted from Software Developer Intern (Jul 2025 – Mar 2026). Earlier: migrated legacy PHP
                    modules to Next.js.
                  </p>

                  <div className="mt-3 space-y-3">
                    {EXPERIENCE_ITEMS.map((item) => (
                      <div key={item.title}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-semibold text-slate-900">{item.title}</p>
                          <span className="text-xs font-semibold text-teal-800">{item.period}</span>
                        </div>
                        {item.stack && <p className="text-xs text-zinc-600">{item.stack}</p>}
                        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-zinc-800">
                          {item.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Project */}
                <section className="mt-4">
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-teal-800 border-b border-zinc-200 pb-1">
                    Project
                  </h4>
                  <div className="mt-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-slate-900">
                        Preeti Semwal – Wellness Website{" "}
                        <span className="font-normal text-teal-800">preetisemwal.in</span>
                      </p>
                      <span className="text-xs font-semibold text-teal-800">Freelance · Live</span>
                    </div>
                    <ul className="mt-1 list-disc pl-4 text-zinc-800">
                      <li>
                        Owned a multi-page Next.js and Tailwind site from requirements to deployment, with
                        per-page SEO metadata and WhatsApp booking.
                      </li>
                    </ul>
                  </div>
                </section>

                {/* Technical Skills */}
                <section className="mt-4">
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-teal-800 border-b border-zinc-200 pb-1">
                    Technical Skills
                  </h4>
                  <dl className="mt-2 space-y-1">
                    {SKILL_ROWS.map((row) => (
                      <div key={row.label} className="flex flex-col sm:flex-row sm:gap-2">
                        <dt className="font-bold text-slate-900 sm:w-32 shrink-0">{row.label}</dt>
                        <dd className="text-zinc-800">{row.items}</dd>
                      </div>
                    ))}
                  </dl>
                </section>

                {/* Education */}
                <section className="mt-4">
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-teal-800 border-b border-zinc-200 pb-1">
                    Education
                  </h4>
                  <div className="mt-2 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p>
                        <span className="font-bold text-slate-900">BCA</span> — Amity University, Jharkhand ·
                        CGPA 8.5
                      </p>
                      <span className="text-xs font-semibold text-teal-800">2023 – 2026</span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p>
                        <span className="font-bold text-slate-900">Diploma in Electrical Engineering</span> —
                        Govt. Polytechnic, Latehar · 77.24%
                      </p>
                      <span className="text-xs font-semibold text-teal-800">2015 – 2018</span>
                    </div>
                  </div>
                </section>

                {/* Certifications & Achievements */}
                <section className="mt-4">
                  <h4 className="text-[11px] font-bold uppercase tracking-widest text-teal-800 border-b border-zinc-200 pb-1">
                    Certifications &amp; Achievements
                  </h4>
                  <ul className="mt-2 space-y-0.5 text-zinc-800">
                    <li>
                      <span className="font-semibold text-slate-900">React JS Development</span> –
                      GeeksforGeeks (Oct 2026) ·{" "}
                      <span className="font-semibold text-slate-900">DSA with Java</span> – Udemy
                    </li>
                    <li>
                      Forage job simulations (Jun 2025):{" "}
                      <span className="font-semibold text-slate-900">AWS APAC Solutions Architecture</span>,{" "}
                      <span className="font-semibold text-slate-900">
                        Accenture UK Technology Apprenticeship
                      </span>
                    </li>
                    <li>
                      <span className="font-semibold text-slate-900">Second Prize</span>, Idea Presentation –
                      Amiphoria Innovision
                    </li>
                  </ul>
                </section>
              </article>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 sm:px-6 text-xs font-mono text-zinc-400">
              <span>In-site preview — scroll to read or explore the case studies on the page.</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-[#FCD116] hover:underline shrink-0 ml-3 cursor-pointer"
              >
                Back to Portfolio
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
