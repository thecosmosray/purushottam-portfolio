"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const RAIL_LINKS = [
  { href: "#work", label: "WORK" },
  { href: "#opensource", label: "GITHUB" },
  { href: "#notes", label: "NOTES" },
  { href: "#timeline", label: "CAREER" },
  { href: "#skills", label: "STACK" },
  { href: "#contact", label: "CONTACT" },
];

export function YellowRail() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop Left Vertical Yellow Rail */}
      <aside
        aria-label="Primary vertical navigation"
        className="hidden lg:flex fixed left-0 top-0 bottom-0 z-40 w-14 flex-col items-center justify-between bg-[#FCD116] py-8 text-[#111111] border-r border-black/15"
      >
        <a
          href="#top"
          className="vertical-rail-text font-mono text-xs font-black tracking-[0.25em] hover:opacity-70 transition-opacity"
        >
          PURUSHOTTAM
        </a>

        <nav aria-label="Section links" className="flex flex-col items-center gap-5">
          {RAIL_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="vertical-rail-text font-mono text-[11px] font-bold tracking-[0.22em] hover:underline underline-offset-4 transition-opacity hover:opacity-75"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <span className="vertical-rail-text font-mono text-[10px] font-bold tracking-widest opacity-80">
          2026
        </span>
      </aside>

      {/* Mobile Top Yellow Bar */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between bg-[#FCD116] px-4 py-2.5 text-[#111111] border-b border-black/15">
        <a href="#top" className="font-mono text-sm font-black tracking-widest min-h-[44px] inline-flex items-center">
          PURUSHOTTAM.DEV
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-black/20 cursor-pointer"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {open && (
        <nav
          aria-label="Mobile"
          className="lg:hidden sticky top-[65px] z-30 bg-[#FCD116] text-[#111111] border-b border-black/20 px-5 py-3 space-y-1"
        >
          {RAIL_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2 font-mono text-xs font-bold tracking-[0.2em] min-h-[44px]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </>
  );
}
