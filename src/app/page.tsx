import { YellowRail } from "@/components/YellowRail";
import { SplitHero } from "@/components/SplitHero";
import { CaseStudies } from "@/components/CaseStudies";
import { OpenSourceGrid } from "@/components/OpenSourceGrid";
import { EngineeringNotes } from "@/components/EngineeringNotes";
import { Timeline } from "@/components/Timeline";
import { SkillsAndCredentials } from "@/components/SkillsAndCredentials";
import { ContactFooter } from "@/components/ContactFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#111111] text-[#F4F3EF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#FCD116] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#111111]"
      >
        Skip to content
      </a>
      <YellowRail />
      <div className="lg:pl-14">
        <main id="main-content">
          <SplitHero />
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 border-b border-white/10">
            <CaseStudies />
          </div>
          <OpenSourceGrid />
          <EngineeringNotes />
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 border-b border-white/10">
            <Timeline />
          </div>
          <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 border-b border-white/10">
            <SkillsAndCredentials />
          </div>
        </main>
        <ContactFooter />
      </div>
    </div>
  );
}
