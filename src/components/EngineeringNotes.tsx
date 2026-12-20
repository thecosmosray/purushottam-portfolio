"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, X } from "lucide-react";
import { ENGINEERING_NOTES, type EngineeringNote } from "@/data/portfolio";
import { InlineCodeText } from "@/components/InlineCodeText";

export function EngineeringNotes() {
  const [activeNote, setActiveNote] = useState<EngineeringNote | null>(null);

  useEffect(() => {
    if (!activeNote) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveNote(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeNote]);

  return (
    <section
      id="notes"
      className="scroll-mt-24 border-b border-white/10 bg-[#111111] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="space-y-2">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FCD116]">
            03 · Engineering Notes
          </p>
          <h2 className="font-sans text-3xl font-black tracking-tight text-[#F4F3EF] sm:text-4xl">
            How I Debug, Architect &amp; Ship
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {ENGINEERING_NOTES.map((note) => (
            <button
              key={note.id}
              type="button"
              onClick={() => setActiveNote(note)}
              className="group flex flex-col justify-between text-left rounded-xl border border-white/10 bg-[#161618] p-6 transition-colors hover:border-[#FCD116] cursor-pointer"
            >
              <div className="w-full space-y-3">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#FCD116]/15 px-2.5 py-1 font-bold text-[#FCD116]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {note.tag}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-zinc-400 group-hover:text-[#FCD116] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-sans text-xl font-bold text-[#F4F3EF] group-hover:text-[#FCD116] transition-colors">
                  {note.title}
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {note.takeaway}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeNote && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="note-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md"
          onClick={() => setActiveNote(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#141416] p-6 sm:p-9 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#141416]/95 pb-5 backdrop-blur-md">
              <div>
                <span className="font-mono text-xs font-bold text-[#FCD116]">
                  {activeNote.tag}
                </span>
                <h3
                  id="note-modal-title"
                  className="mt-1.5 font-sans text-2xl font-black text-[#F4F3EF] sm:text-3xl"
                >
                  {activeNote.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveNote(null)}
                aria-label="Close engineering note"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-zinc-200 hover:border-[#FCD116] hover:text-[#FCD116] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm sm:text-base text-zinc-200 leading-relaxed">
              {activeNote.paragraphs.map((p, idx) => (
                <p key={idx}>
                  <InlineCodeText text={p} />
                </p>
              ))}

              {activeNote.codeSnippet && (
                <pre className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#0B0B0C] p-4 font-mono text-xs text-zinc-200 leading-relaxed">
                  <code>{activeNote.codeSnippet}</code>
                </pre>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
              <a
                href="#work"
                onClick={() => setActiveNote(null)}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FCD116] hover:underline underline-offset-4 min-h-[44px]"
              >
                Jump to Case Studies
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setActiveNote(null)}
                className="rounded-lg border border-white/15 px-4 py-2 font-mono text-xs text-zinc-300 hover:border-white/35 cursor-pointer min-h-[44px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
