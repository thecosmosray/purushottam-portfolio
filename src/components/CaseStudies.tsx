"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  ImageIcon,
  Workflow,
  X,
} from "lucide-react";
import { CASE_STUDIES, type CaseStudy, type ProjectVisual } from "@/data/portfolio";
import { InlineCodeText } from "@/components/InlineCodeText";
import {
  ContractGridUIMockup,
  CrmValidationUIMockup,
  DarkArchitectureDiagram,
  ExecutiveBriefUIMockup,
  InvoiceExportUIMockup,
  MobileDeviceFrame,
  StorefrontPlpUIMockup,
} from "@/components/DarkCaseVisuals";

type FilterKey = "all" | "ai-fullstack" | "nextjs-frontend" | "qa-reliability";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All (05)" },
  { key: "ai-fullstack", label: "AI & Full-Stack" },
  { key: "nextjs-frontend", label: "Next.js & Frontend" },
  { key: "qa-reliability", label: "QA & Reliability" },
];

function matchesFilter(study: CaseStudy, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "ai-fullstack") {
    return study.id === "contract-analysis" || study.id === "invoice-pricing";
  }
  if (filter === "nextjs-frontend") {
    return study.id === "multi-storefront" || study.id === "preetisemwal";
  }
  return study.id === "medicare-crm" || study.id === "invoice-pricing";
}

function renderVisual(vis: ProjectVisual, compact = false) {
  if (vis.kind === "ui-contract-grid") return <ContractGridUIMockup compact={compact} />;
  if (vis.kind === "ui-contract-brief") return <ExecutiveBriefUIMockup />;
  if (vis.kind === "ui-storefront") return <StorefrontPlpUIMockup compact={compact} />;
  if (vis.kind === "ui-invoice") return <InvoiceExportUIMockup compact={compact} />;
  if (vis.kind === "ui-crm") return <CrmValidationUIMockup compact={compact} />;
  if (vis.kind === "diagram" && vis.diagramNodes) {
    return <DarkArchitectureDiagram title={vis.alt} nodes={vis.diagramNodes} />;
  }
  if (vis.kind === "mobile-frame" && vis.src) {
    return <MobileDeviceFrame src={vis.src} alt={vis.alt} />;
  }
  if (vis.src) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#0d0d10]">
        <Image
          src={vis.src}
          alt={vis.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 820px"
          className="object-cover object-top"
        />
      </div>
    );
  }
  return null;
}

export function CaseStudies() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [activeStudyIdx, setActiveStudyIdx] = useState<number | null>(null);
  const [activeVisualIdx, setActiveVisualIdx] = useState(0);

  const activeStudy = activeStudyIdx !== null ? CASE_STUDIES[activeStudyIdx] : null;

  useEffect(() => {
    if (activeStudyIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveStudyIdx(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeStudyIdx]);

  const filtered = CASE_STUDIES.filter((s) => matchesFilter(s, filter));

  const openStudyById = (id: string) => {
    const idx = CASE_STUDIES.findIndex((s) => s.id === id);
    if (idx !== -1) {
      setActiveStudyIdx(idx);
      setActiveVisualIdx(0);
    }
  };

  const stepStudy = (delta: number) => {
    if (activeStudyIdx === null) return;
    const next = (activeStudyIdx + delta + CASE_STUDIES.length) % CASE_STUDIES.length;
    setActiveStudyIdx(next);
    setActiveVisualIdx(0);
  };

  return (
    <section id="work" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FCD116]">
            01 · Selected Work
          </p>
          <h2 className="mt-2 font-sans text-3xl font-black tracking-tight text-[#F4F3EF] sm:text-4xl">
            Production Case Studies
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter case studies"
          className="flex flex-wrap gap-3 border-b border-white/10 pb-1.5"
        >
          {FILTERS.map((f) => {
            const selected = filter === f.key;
            return (
              <button
                key={f.key}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setFilter(f.key)}
                className={`relative pb-1.5 text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer min-h-[44px] ${
                  selected
                    ? "text-[#F4F3EF] after:absolute after:bottom-[-7px] after:left-0 after:right-0 after:h-[2px] after:bg-[#FCD116]"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="group/list space-y-5">
        {filtered.map((study, idx) => {
          const indexLabel = String(idx + 1).padStart(2, "0");
          const previewVisual = study.visuals[0];
          const visualCountLabel =
            study.visuals.length === 1 ? "1 visual" : `${study.visuals.length} visuals`;

          return (
            <article
              key={study.id}
              className="group relative rounded-2xl border border-white/10 bg-[#151518] p-5 sm:p-7 transition-all duration-300 hover:!opacity-100 group-hover/list:opacity-70 hover:border-[#FCD116]/60"
            >
              <div className="grid gap-6 md:grid-cols-[1fr_270px] md:items-center">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-zinc-400">
                    <span className="font-bold text-[#FCD116]">{indexLabel}</span>
                    <span>/</span>
                    <span>{study.period}</span>
                    <span>/</span>
                    <span className="text-zinc-300">{study.badge}</span>
                  </div>

                  <div>
                    <h3 className="font-sans text-2xl font-bold text-[#F4F3EF] group-hover:text-[#FCD116] transition-colors">
                      {study.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-zinc-300">
                      {study.clientLabel}
                    </p>
                  </div>

                  <p className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
                    {study.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {study.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-[#F4F3EF]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => openStudyById(study.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#FCD116] px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-[#111111] hover:bg-[#ffe047] transition-colors cursor-pointer min-h-[44px]"
                    >
                      Inspect Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono font-semibold uppercase tracking-wider text-[#FCD116] hover:underline underline-offset-4 min-h-[44px]"
                      >
                        Visit Live Site
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {previewVisual && (
                  <button
                    type="button"
                    onClick={() => openStudyById(study.id)}
                    aria-label={`Preview ${study.title} visuals`}
                    className="block w-full text-left overflow-hidden rounded-xl border border-white/15 bg-[#0d0d10] p-2.5 transition-transform duration-300 group-hover:scale-[1.02] cursor-pointer"
                  >
                    <div className="mb-2 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                      <span>UI Preview</span>
                      <span className="text-[#FCD116]">{visualCountLabel}</span>
                    </div>
                    {previewVisual.kind === "image" && previewVisual.src ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#151518]">
                        <Image
                          src={previewVisual.src}
                          alt={previewVisual.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 270px"
                          className="object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="overflow-hidden rounded-lg">
                        {renderVisual(previewVisual, true)}
                      </div>
                    )}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Visual-First Case Study Modal with Sticky Header & Prev/Next */}
      {activeStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md"
          onClick={() => setActiveStudyIdx(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#141416] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header — controls on top row so mobile title never truncates */}
            <div className="sticky top-0 z-20 space-y-2 border-b border-white/10 bg-[#141416]/95 px-5 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#FCD116]">
                  <span>{activeStudy.badge}</span>
                  <span className="text-zinc-500">/</span>
                  <span className="text-zinc-300">{activeStudy.period}</span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => stepStudy(-1)}
                    aria-label="Previous case study"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-zinc-300 hover:border-[#FCD116] hover:text-[#FCD116] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepStudy(1)}
                    aria-label="Next case study"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-zinc-300 hover:border-[#FCD116] hover:text-[#FCD116] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStudyIdx(null)}
                    aria-label="Close case study"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-zinc-200 hover:border-[#FCD116] hover:text-[#FCD116] cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <h3
                id="case-study-modal-title"
                className="font-sans text-xl font-black text-[#F4F3EF] sm:text-2xl leading-tight"
              >
                {activeStudy.title}
              </h3>
            </div>

            <div className="p-5 sm:p-8 space-y-7">
              {activeStudy.visuals.length > 0 && (
                <div>
                  <div className="rounded-xl border border-white/10 bg-[#0B0B0C] p-3">
                    {renderVisual(activeStudy.visuals[activeVisualIdx])}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                      <p className="font-mono text-xs text-zinc-300">
                        {activeStudy.visuals[activeVisualIdx].caption}
                      </p>
                      <span className="font-mono text-xs text-zinc-400">
                        {activeVisualIdx + 1} / {activeStudy.visuals.length}
                      </span>
                    </div>
                  </div>

                  {activeStudy.visuals.length > 1 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeStudy.visuals.map((vis, i) => (
                        <button
                          key={`${vis.alt}-${i}`}
                          type="button"
                          onClick={() => setActiveVisualIdx(i)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-mono transition-colors cursor-pointer min-h-[44px] ${
                            i === activeVisualIdx
                              ? "bg-[#FCD116] text-[#111111] font-bold"
                              : "border border-white/15 text-zinc-300 hover:border-white/35"
                          }`}
                        >
                          {vis.kind === "diagram" ? (
                            <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {vis.kind === "diagram" ? "Flow" : "UI"} {i + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {activeStudy.metrics.map((m) => (
                  <span
                    key={m}
                    className="rounded-md border border-[#FCD116]/30 bg-[#FCD116]/10 px-3 py-1 font-mono text-xs font-semibold text-[#FCD116]"
                  >
                    {m}
                  </span>
                ))}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#FCD116]">
                    The Problem
                  </h4>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
                    <InlineCodeText text={activeStudy.problem} />
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#FCD116]">
                    What I Built
                  </h4>
                  <ul className="mt-2.5 space-y-2.5">
                    {activeStudy.solution.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-200 leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FCD116]" />
                        <span>
                          <InlineCodeText text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <p className="font-mono text-xs text-zinc-400">
                  {activeStudy.tech.join(" · ")}
                </p>

                {activeStudy.liveUrl && (
                  <a
                    href={activeStudy.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FCD116] px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-[#111111] hover:bg-[#ffe047] transition-colors min-h-[44px]"
                  >
                    Open {activeStudy.liveUrl.replace("https://", "")}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
