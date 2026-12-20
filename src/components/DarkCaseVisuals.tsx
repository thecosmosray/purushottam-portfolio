import Image from "next/image";

export function ContractGridUIMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`w-full rounded-lg border border-white/10 bg-[#0d0d10] font-mono text-zinc-200 ${
        compact ? "p-2.5 text-[10px]" : "p-4 text-xs"
      }`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
        <span className="font-sans font-bold text-white">Corpus Documents</span>
        <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-300">
          109 / 109 Parsed
        </span>
      </div>

      <div className="mt-2.5 space-y-1.5">
        {[
          { doc: "Payer-Agreement-01.pdf", status: "Tagged", guard: "Human Edit Locked" },
          { doc: "Pharmacy-Network-14.pdf", status: "Tagged", guard: "Source Cited" },
          ...(compact ? [] : [{ doc: "Medicaid-Addendum-08.pdf", status: "Briefed", guard: "Counterparty #12" }]),
        ].map((row) => (
          <div
            key={row.doc}
            className="flex items-center justify-between gap-2 rounded border border-white/5 bg-white/[0.03] px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="truncate text-zinc-200">{row.doc}</span>
              <span className="hidden sm:inline-block h-2.5 w-14 rounded bg-zinc-700/80" aria-hidden="true" />
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="rounded bg-[#FCD116]/15 px-1.5 py-0.5 text-[10px] text-[#FCD116]">
                {row.guard}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExecutiveBriefUIMockup() {
  return (
    <div className="w-full rounded-lg border border-white/10 bg-[#0d0d10] p-4 font-mono text-xs text-zinc-200">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="font-sans text-sm font-bold text-white">
          Executive Brief · Counterparty Rollup
        </span>
        <span className="rounded bg-[#FCD116]/15 px-2 py-0.5 text-[10px] text-[#FCD116]">
          109 Contracts → 36 Counterparties
        </span>
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded border border-white/10 bg-white/[0.03] p-3 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-zinc-300 font-bold">Counterparty #04</span>
            <span className="text-[10px] text-emerald-300">4 Linked Docs</span>
          </div>
          <div className="h-2 w-28 rounded bg-zinc-700/80" aria-hidden="true" />
          <div className="text-[10px] text-zinc-400">
            Timeline: 2023 Base → 2025 Amendment → Auto-Renew
          </div>
        </div>
        <div className="rounded border border-white/10 bg-white/[0.03] p-3 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-zinc-300 font-bold">Save-Guard Citation</span>
            <span className="text-[10px] text-[#FCD116]">§ 4.2 Fee Schedule</span>
          </div>
          <div className="h-2 w-32 rounded bg-zinc-700/80" aria-hidden="true" />
          <div className="text-[10px] text-zinc-400">
            Human-edited rate preserved over LLM re-run
          </div>
        </div>
      </div>
    </div>
  );
}

export function StorefrontPlpUIMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`w-full rounded-lg border border-white/10 bg-[#0d0d10] font-mono text-zinc-200 ${
        compact ? "p-2.5 text-[10px]" : "p-4 text-xs"
      }`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
        <span className="font-sans font-bold text-white">Tenant PLP · SSR</span>
        <span className="rounded bg-[#FCD116]/15 px-2 py-0.5 text-[10px] text-[#FCD116]">
          config/&lt;host&gt;/
        </span>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <div className="rounded border border-white/10 bg-white/[0.03] p-2 space-y-1">
          <div className="text-[10px] text-[#FCD116]">Layout 1 · Host A</div>
          <div className="h-2 w-16 rounded bg-zinc-700/80" aria-hidden="true" />
          <div className="text-[10px] text-zinc-400">SSR Metadata + Cart</div>
        </div>
        <div className="rounded border border-white/10 bg-white/[0.03] p-2 space-y-1">
          <div className="text-[10px] text-emerald-300">Layout 2 · Host B</div>
          <div className="h-2 w-16 rounded bg-zinc-700/80" aria-hidden="true" />
          <div className="text-[10px] text-zinc-400">Refine By + Search</div>
        </div>
      </div>
    </div>
  );
}

export function InvoiceExportUIMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`w-full rounded-lg border border-white/10 bg-[#0d0d10] font-mono text-zinc-200 ${
        compact ? "p-2.5 text-[10px]" : "p-4 text-xs"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
        <span className="font-sans font-bold text-white">Price Changes</span>
        <div className="inline-flex items-center gap-1.5 rounded bg-[#FCD116] px-2 py-1 text-[10px] font-bold text-[#111111]">
          <span className="h-2.5 w-2.5 animate-spin rounded-full border-2 border-[#111111] border-t-transparent" />
          Exporting 1,420…
        </div>
      </div>

      <div className="mt-2 space-y-1.5">
        {[
          { sku: "SKU-4019", delta: "+14.2%", checked: true },
          { sku: "SKU-4022", delta: "+8.7%", checked: false },
          ...(compact ? [] : [{ sku: "SKU-4088", delta: "-3.1%", checked: true }]),
        ].map((row) => (
          <div
            key={row.sku}
            className="flex items-center justify-between rounded border border-white/5 bg-white/[0.03] px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded border text-[9px] ${
                  row.checked
                    ? "border-[#FCD116] bg-[#FCD116] text-[#111111] font-bold"
                    : "border-zinc-600 text-transparent"
                }`}
              >
                ✓
              </span>
              <span className="text-zinc-200">{row.sku}</span>
            </div>
            <span className="text-[#FCD116]">{row.delta}</span>
          </div>
        ))}
      </div>

      {!compact && (
        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] text-zinc-400">
          <span>Mode: export-all (reuses active filters, excludes 1 unticked ID)</span>
          <span className="text-emerald-400">Job #842 · Polling</span>
        </div>
      )}
    </div>
  );
}

export function CrmValidationUIMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`w-full rounded-lg border border-white/10 bg-[#0d0d10] font-mono text-zinc-200 ${
        compact ? "p-2.5 text-[10px]" : "p-4 text-xs"
      }`}
    >
      <div className={`grid gap-2 ${compact ? "grid-cols-1" : "sm:grid-cols-2 gap-3"}`}>
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-2.5 space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-sans font-bold text-red-300">
              2 fields need attention
            </span>
            <span className="text-[10px] text-red-300/80">Auto-scrolled</span>
          </div>
          {!compact && (
            <ul className="space-y-1 text-[11px] text-zinc-200">
              <li>• Carrier dropdown: select a valid carrier</li>
              <li>• Effective Date: required before saving</li>
            </ul>
          )}
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-sans font-bold text-[#FCD116]">
              Sentry Boundary
            </span>
            <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-300">
              401/403 Filtered
            </span>
          </div>
          {!compact && (
            <div className="space-y-1 text-[11px] text-zinc-400">
              <div>401 / 403 Auth → Handled in UI</div>
              <div className="text-zinc-200">500 / TypeError → Sent to Sentry</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function DarkArchitectureDiagram({
  title,
  nodes,
}: {
  title: string;
  nodes: { label: string; sub: string }[];
}) {
  return (
    <div className="w-full rounded-lg border border-white/10 bg-[#0d0d10] p-5">
      <div className="mb-4 font-mono text-[11px] uppercase tracking-widest text-[#FCD116]">
        {title}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {nodes.map((node, idx) => (
          <div
            key={node.label}
            className="relative rounded-lg border border-white/10 bg-[#151518] p-3.5"
          >
            <div className="font-mono text-[10px] text-zinc-400">
              0{idx + 1}
            </div>
            <div className="mt-1 font-sans text-sm font-bold text-white">
              {node.label}
            </div>
            <div className="mt-1 font-mono text-[11px] text-zinc-300 leading-snug">
              {node.sub}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MobileDeviceFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="flex justify-center py-2">
      <div className="relative w-[220px] sm:w-[240px] aspect-[9/19] rounded-[28px] border-[4px] border-zinc-700 bg-black p-1.5 shadow-2xl">
        <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-white">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="240px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
