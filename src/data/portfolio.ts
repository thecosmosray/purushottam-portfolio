export interface ProjectVisual {
  kind:
    | "image"
    | "mobile-frame"
    | "ui-contract-grid"
    | "ui-contract-brief"
    | "ui-invoice"
    | "ui-storefront"
    | "ui-crm"
    | "diagram";
  src?: string;
  alt: string;
  caption: string;
  diagramNodes?: { label: string; sub: string }[];
}

export interface CaseStudy {
  id: string;
  title: string;
  clientLabel: string;
  period: string;
  role: string;
  badge: "NDA Case Study" | "Live Freelance";
  summary: string;
  metrics: string[];
  problem: string;
  solution: string[];
  tech: string[];
  visuals: ProjectVisual[];
  liveUrl?: string;
}

export interface OpenSourceProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  language: string;
  year: string;
  repoUrl: string;
  liveUrl?: string;
  highlights: string[];
}

export interface EngineeringNote {
  id: string;
  title: string;
  takeaway: string;
  tag: string;
  caseStudyId: string;
  paragraphs: string[];
  codeSnippet: string;
}

export interface ExperienceRole {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  projects?: string[];
}

export const PROFILE = {
  name: "Purushottam Kumar",
  shortName: "Purushottam",
  role: "Forward Deployed · Full-Stack Engineer",
  stackLine: "React · Next.js · TypeScript · Django · AWS",
  location: "Bokaro, Jharkhand · Open to Pan-India Relocation",
  email: "purushottamk938@gmail.com",
  phone: "+91 7277501688",
  linkedin: "https://www.linkedin.com/in/purushottam-kumar-52b20132a",
  github: "https://github.com/thecosmosray",
  resumeUrl: "/Purushottam-Kumar-Resume.pdf",
  avatar: "/images/profile.jpg",
  tagline:
    "Finally you found me. I write TypeScript, argue with LLMs so they don't overwrite human edits, and clean up repos the last devs walked out on.",
  bio: "Forward Deployed Full-Stack Engineer orchestrating AI coding agents to ship fast while owning the full lifecycle: system architecture, AWS, production debugging, client requirements, and code review.",
};

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    company: "CodeArrest Softwares Pvt. Ltd.",
    role: "Software Developer Associate (Promoted from Intern in 8 months)",
    period: "Jul 2025 – Present",
    location: "Remote · Full-Time from Mar 2026",
    summary:
      "Migrated legacy PHP modules to Next.js, then embedded directly inside four client product teams across health-tech, e-commerce, trade supply, and insurance-tech.",
    projects: [
      "Contract-Analysis AI Portal (May 2026–Present)",
      "Invoice & Pricing Platform (May–Jun 2026)",
      "Multi-Store B2B Storefront (Mar–Apr 2026)",
      "Medicare-Agency CRM (Jan–Feb 2026)",
    ],
  },
  {
    company: "BlockseBlock (ICP Hub India)",
    role: "Blockchain Developer Intern",
    period: "Jun – Jul 2025",
    location: "Remote",
    summary:
      "Built a Decentralized Content Monetization platform using React, Rust (Actix-web), Internet Identity, and ICP canisters.",
  },
  {
    company: "Filo",
    role: "Doubt Solver (Freelance)",
    period: "Nov 2022 – Jul 2024",
    location: "Remote",
    summary:
      "Mentored students 1-on-1 in technical and quantitative problem-solving.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "contract-analysis",
    title: "Contract-Analysis AI Portal",
    clientLabel: "US Health-Tech Start-Up (NDA)",
    period: "May 2026 – Present",
    role: "Led AI Profiles, Executive Brief & Portal UI",
    badge: "NDA Case Study",
    summary:
      "LLM-backed contract profiles with human-edit save guards, plus a rule-based executive brief grouping 109 pilot contracts into 36 counterparty relationships.",
    metrics: ["109 → 36 counterparty brief", "~4h → ~40m extraction run"],
    problem:
      "Analysts had to read hundreds of payer PDFs by hand, and re-running LLM extractions risked silently overwriting human edits.",
    solution: [
      "Led `pydantic-ai` document profiles with source quotes, rate-limit retries, and a save guard so AI never overwrites user edits.",
      "Built the rule-based executive brief (no LLM) grouping 109 contracts into 36 counterparty timelines with Mermaid maps and lazy loading.",
      "Shipped the extraction grid, chat UI, theme tokens, and separate Vite marketing site.",
    ],
    tech: ["React 18", "TypeScript", "Django", "GraphQL", "Celery", "PostgreSQL + pgvector", "pydantic-ai", "AWS"],
    visuals: [
      {
        kind: "ui-contract-grid",
        alt: "Corpus Documents Grid",
        caption: "Documents Grid — 109/109 parsed contracts, status chips, and save-guarded profile tags (redacted NDA view)",
      },
      {
        kind: "ui-contract-brief",
        alt: "Executive Brief Counterparty View",
        caption: "Executive Brief — Rule-based grouping of 109 contracts into 36 counterparty timelines (redacted NDA view)",
      },
      {
        kind: "diagram",
        alt: "Contract-Analysis AI Portal Architecture",
        caption: "System Flow — React/Amplify UI → Django GraphQL → Celery + pydantic-ai + pgvector",
        diagramNodes: [
          { label: "React 18 + Apollo", sub: "Extraction grid, brief & save-guarded tag edits" },
          { label: "Django + Celery", sub: "GraphQL API, rate-limit retries & rule-based brief" },
          { label: "pydantic-ai + pgvector", sub: "Typed source-cited extraction & vector search" },
        ],
      },
    ],
  },
  {
    id: "invoice-pricing",
    title: "Invoice & Pricing Platform",
    clientLabel: "Trade-Supply Business (NDA)",
    period: "May – Jun 2026",
    role: "Full-Stack Developer (React & Python)",
    badge: "NDA Case Study",
    summary:
      "'Select all + Export' only exported page 1 and hoped nobody would count the rows. Replaced it with a real backend export job—and stopped Esc filter history from bleeding across pages.",
    metrics: ["100% filtered dataset export", "dbt-validated Gemini retry fix"],
    problem:
      "Browser-only export ignored unloaded rows, a multi-invoice Gemini schema overrode single-line retries, and `Esc` filter history leaked across pages.",
    solution: [
      "Built async backend export supporting selected IDs, export-all via active list filters, and exclusions—with fixed-width inline polling.",
      "Traced the Gemini retry-schema override across Python DAO/schema layers and validated the fix downstream with `dbt`.",
      "Isolated `Esc` filter restoration per page using a single `storageKey`.",
    ],
    tech: ["React", "TypeScript", "Python API", "Google Gemini", "dbt"],
    visuals: [
      {
        kind: "ui-invoice",
        alt: "Price Changes Table and Async Export UI",
        caption: "Price Changes Export UI — Reuses active list filters, supports exclusions, polls async job inline",
      },
      {
        kind: "diagram",
        alt: "Async Export and Gemini Retry Architecture",
        caption: "System Flow — React polling UI → Python export job & Gemini line-item retry → dbt",
        diagramNodes: [
          { label: "React + TypeScript", sub: "Fixed-width export polling & page-scoped storageKey" },
          { label: "Python DAO / API", sub: "Async export-all with filter payload & exclusions" },
          { label: "Gemini + dbt", sub: "Line-item retry schema fix validated downstream" },
        ],
      },
    ],
  },
  {
    id: "multi-storefront",
    title: "Multi-Store B2B Storefront",
    clientLabel: "Parts Retail Platform (NDA)",
    period: "Mar – Apr 2026",
    role: "Main Developer (Milestones 1 & 2)",
    badge: "NDA Case Study",
    summary:
      "Two devs walked out mid-milestone, store domains were hardcoded in React files, and Jest was dead. Moved tenant config to the server, revived the test suite, and shipped both milestones.",
    metrics: ["0 code changes per new store", "2 / 2 milestones delivered"],
    problem:
      "Hardcoded store checks and client-side CMS fetching meant crawlers saw the default store's HTML regardless of domain.",
    solution: [
      "Replaced hardcoded stores with hostname-driven `config/<hostname>/` folders inside `*.server.ts` boundaries.",
      "Moved tenant resolution, CMS section order, and `generateMetadata` SEO to Next.js Server Components.",
      "Built login/guest modals, filtered PLP, cart & vehicle selector, and fixed the broken Jest suite.",
    ],
    tech: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "Jest"],
    visuals: [
      {
        kind: "ui-storefront",
        alt: "Multi-Store Hostname-Driven PLP UI",
        caption: "Hostname-Driven Storefront — Single Next.js codebase rendering per-tenant themes & SSR metadata (redacted NDA view)",
      },
      {
        kind: "diagram",
        alt: "Hostname-Driven SSR Architecture",
        caption: "System Flow — Request Hostname → *.server.ts config → SSR HTML + generateMetadata",
        diagramNodes: [
          { label: "Hostname Resolver", sub: "Reads config/<hostname>/ inside *.server.ts" },
          { label: "Next.js SSR + SEO", sub: "Per-store generateMetadata & CMS section order" },
          { label: "TenantContext UI", sub: "Shared auth, PLP filters, cart & Jest suite" },
        ],
      },
    ],
  },
  {
    id: "medicare-crm",
    title: "Medicare-Agency CRM",
    clientLabel: "US Health-Insurance CRM (NDA)",
    period: "Jan – Feb 2026",
    role: "Frontend Developer & QA",
    badge: "NDA Case Study",
    summary:
      "Sentry was paging on users mistyping passwords (401s) while real crashes quietly slid past. Silenced the noise, fixed the real bugs, and made forms scroll to the error instead of just turning red and shrugging.",
    metrics: ["10-area QA test plan", "400/401/403 noise filtered"],
    problem:
      "Expected auth failures drowned out real crashes in Sentry, and silent form validation locked Carrier/Contact dropdowns.",
    solution: [
      "Filtered expected 400/401/403 responses from Sentry and fixed real crashes (undefined search-params hook, non-numeric `conversionRate` parsing).",
      "Built a validation summary modal that explains what failed and auto-scrolls to the offending field.",
      "Delivered a 10-area CSV test plan across Contacts, Policies, Permissions, and Analytics.",
    ],
    tech: ["Next.js", "React", "Axios", "Sentry"],
    visuals: [
      {
        kind: "ui-crm",
        alt: "CRM Validation Modal and Sentry Filter",
        caption: "Form Validation & Sentry Boundary — Auto-scrolling error modal + expected 401/403 filtering",
      },
      {
        kind: "diagram",
        alt: "CRM Error Handling Flow",
        caption: "System Flow — Axios Interceptor → Expected UI Feedback vs. Real Sentry Alerts",
        diagramNodes: [
          { label: "Policy / Contact Forms", sub: "Auto-scroll validation & safe dropdown state" },
          { label: "Axios Error Boundary", sub: "Catches 400/401/403 cleanly in UI" },
          { label: "Sentry + 10-Area QA", sub: "Surfaces real TypeErrors & defensive parsing" },
        ],
      },
    ],
  },
  {
    id: "preetisemwal",
    title: "Preeti Semwal — Wellness Website",
    clientLabel: "preetisemwal.in · Freelance · Live",
    period: "2026",
    role: "Sole Developer",
    badge: "Live Freelance",
    summary:
      "Owned a multi-page Next.js + Tailwind wellness site from scratch to production—per-page SEO metadata, responsive layout, and one-tap WhatsApp booking.",
    metrics: ["Live at preetisemwal.in", "Per-page SEO metadata"],
    problem:
      "Built the client's full web presence from initial requirements to deployment with zero-friction mobile booking.",
    solution: [
      "Built responsive multi-page Next.js + Tailwind UI with per-page SEO metadata.",
      "Integrated direct WhatsApp booking flows for one-tap appointment inquiries.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    visuals: [
      {
        kind: "image",
        src: "/images/projects/preetisemwal/desktop.png",
        alt: "Preeti Semwal Desktop View",
        caption: "Live Desktop (1280×800) — Production homepage and service navigation",
      },
      {
        kind: "mobile-frame",
        src: "/images/projects/preetisemwal/mobile.png",
        alt: "Preeti Semwal Mobile View",
        caption: "Live Mobile (375×812) — Responsive layout and WhatsApp booking CTA",
      },
    ],
    liveUrl: "https://preetisemwal.in",
  },
];

export const FEATURED_OPEN_SOURCE: OpenSourceProject = {
  id: "decent-monetize",
  name: "DecentMonetize (TeamProjectBseB)",
  tagline: "Decentralized Content Monetization Platform",
  description:
    "Built during the BlockseBlock ICP Hub internship: React frontend with Internet Identity authentication paired with a Rust Actix-web and ICP canister backend using SHA-256 content ownership hashing.",
  language: "Rust · React · ICP",
  year: "2025",
  repoUrl: "https://github.com/thecosmosray/TeamProjectBseB",
  highlights: ["SHA-256 ownership hashing", "Internet Identity auth", "Rust Actix-web + ICP"],
};

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: "note-save-guard",
    tag: "AI Systems",
    title: "Never let an LLM overwrite a human edit",
    takeaway:
      "Pairing pydantic-ai typed schemas with a save guard so background re-runs don't wipe analyst corrections.",
    caseStudyId: "contract-analysis",
    paragraphs: [
      "Background LLM jobs re-run after prompt updates or rate-limit retries. Without an ownership check, a re-run silently overwrites manual corrections an analyst already saved.",
      "We attached an `edited_by_user` guard flag to every `pydantic-ai` extracted tag: if a human edited the field, new AI output is stored as a suggestion instead of overwriting the active value.",
    ],
    codeSnippet: `async def persist_profile_tag(tag_id: str, llm_output: ContractTag) -> None:
    existing = await ProfileTag.objects.aget(id=tag_id)
    if existing.edited_by_user:
        await existing.asave_suggestion(llm_output.model_dump())
        return
    await existing.aapply_extraction(llm_output.model_dump())`,
  },
  {
    id: "note-hostname-config",
    tag: "Next.js SSR",
    title: "Replacing hardcoded tenants with hostname config",
    takeaway:
      "Moving store resolution into *.server.ts and generateMetadata so every retailer gets crawlable HTML.",
    caseStudyId: "multi-storefront",
    paragraphs: [
      "Hardcoded domain checks and client-side CMS fetches meant search crawlers saw the default store's HTML regardless of domain.",
      "Moving tenant resolution into `*.server.ts` and `generateMetadata` reads `config/<hostname>/` on the server—so adding a new store requires only a config folder.",
    ],
    codeSnippet: `export async function generateMetadata() {
  const tenant = await resolveTenantFromHost();
  return { title: tenant.seo.title, description: tenant.seo.description };
}`,
  },
  {
    id: "note-silent-export",
    tag: "Full-Stack",
    title: "Why 'Select all + Export' silently dropped rows",
    takeaway:
      "Moving table exports from loaded browser state to a backend async job with filter reuse and exclusions.",
    caseStudyId: "invoice-pricing",
    paragraphs: [
      "A browser-only 'Select all + Export' only knows about rows currently loaded in memory—silently dropping unloaded pages.",
      "We replaced it with an async backend export supporting selected IDs, export-all via the active list filter payload, and excluded IDs for unticked rows.",
    ],
    codeSnippet: `type ExportRequest =
  | { mode: "selected"; ids: string[] }
  | { mode: "all"; filters: ListFilters; excludedIds: string[] };`,
  },
  {
    id: "note-sentry-noise",
    tag: "Reliability",
    title: "Clearing Sentry noise to catch real crashes",
    takeaway:
      "Filtering expected 400/401/403 responses from Sentry and replacing silent red borders with auto-scroll modals.",
    caseStudyId: "medicare-crm",
    paragraphs: [
      "Throwing expected 401/403 responses into Sentry buried real `TypeError` crashes from non-numeric `conversionRate` strings.",
      "Filtering expected auth errors in Sentry's `beforeSend` hook (and catching them in the Axios boundary) immediately surfaced the real bugs, while an auto-scrolling validation modal showed users exactly which field failed.",
    ],
    codeSnippet: `Sentry.init({
  beforeSend(event, hint) {
    const status = (hint.originalException as AxiosError)?.response?.status;
    if (status && [400, 401, 403].includes(status)) return null;
    return event;
  },
});`,
  },
];

export const SKILL_GROUPS = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js (App Router & SSR)", "TypeScript", "JavaScript (ES6+)", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    category: "Backend & Systems",
    items: ["Python", "Django", "GraphQL", "REST APIs", "Celery", "PostgreSQL / pgvector", "Rust (Actix-web, ICP)", "Java"],
  },
  {
    category: "AI & Data",
    items: ["pydantic-ai", "OpenAI (GPT-4o)", "DeepSeek", "Google Gemini", "dbt", "Docling"],
  },
  {
    category: "Testing & Cloud",
    items: ["Jest", "Vitest", "Playwright", "Git / GitHub", "Docker", "Sentry", "AWS (Amplify, ECS, S3)"],
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Amity University, Jharkhand",
    period: "2023 – 2026",
    detail: "8.5 CGPA",
  },
  {
    degree: "Diploma in Electrical Engineering",
    institution: "Govt. Polytechnic, Latehar",
    period: "2015 – 2018",
    detail: "77.24%",
  },
];

export const CERTIFICATIONS = [
  "React JS Development — GeeksforGeeks (Oct 2026)",
  "DSA with Java — Udemy",
  "Second Prize, Idea Presentation — Amiphoria Innovision",
];
