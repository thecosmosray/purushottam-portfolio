"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, FileDown, Mail, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PROFILE } from "@/data/portfolio";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <footer id="contact" className="scroll-mt-24 py-20 sm:py-24 bg-[#111111]">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#FCD116]">
              Available for Forward Deployed &amp; Full-Stack Roles · Pan-India
            </p>
            <h2 className="font-sans text-4xl font-black leading-[1.05] text-[#F4F3EF] sm:text-5xl">
              I read the <span className="font-serif italic text-[#FCD116]">stack trace</span> so you don&apos;t have to.
            </h2>
            <p className="max-w-lg text-sm sm:text-base text-zinc-300 leading-relaxed">
              Even this portfolio was built with an AI agent—feel free to grill
              me on the tech stack, AWS, or any architecture in an interview (I
              actually read the code it writes).
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#FCD116] px-5 py-3 text-xs font-mono font-bold uppercase tracking-wider text-[#111111] hover:bg-[#ffe047] transition-colors min-h-[44px]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-3 text-xs font-mono uppercase tracking-wider text-zinc-200 hover:border-white/40 transition-colors cursor-pointer min-h-[44px]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#FCD116]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Purushottam-Kumar-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-3 text-xs font-mono uppercase tracking-wider text-zinc-200 hover:border-[#FCD116] hover:text-[#FCD116] transition-colors min-h-[44px]"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                Resume PDF
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10 text-sm font-mono">
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              aria-label={`Call ${PROFILE.phone}`}
              className="flex items-center justify-between py-3.5 text-zinc-200 hover:text-[#FCD116] transition-colors min-h-[44px]"
            >
              <span className="inline-flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </span>
              <span className="text-xs text-zinc-400">Phone</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-3.5 text-zinc-200 hover:text-[#FCD116] transition-colors min-h-[44px]"
            >
              <span className="inline-flex items-center gap-2.5">
                <LinkedInIcon className="h-3.5 w-3.5 text-zinc-400" />
                LinkedIn
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between py-3.5 text-zinc-200 hover:text-[#FCD116] transition-colors min-h-[44px]"
            >
              <span className="inline-flex items-center gap-2.5">
                <GitHubIcon className="h-3.5 w-3.5 text-zinc-400" />
                github.com/thecosmosray
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs font-mono text-zinc-400 sm:flex-row">
          <p>© 2026 Purushottam Kumar</p>
          <p>Bokaro Steel City, India</p>
        </div>
      </div>
    </footer>
  );
}
