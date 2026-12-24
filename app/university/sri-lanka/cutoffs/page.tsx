import Link from "next/link";
import CutoffExplorer from "./CutoffExplorer";

export const metadata = {
  title: "Sri Lanka University Cut-off Z-Scores by District (2025/2026)",
  description: "Search 2025/2026 Sri Lankan university course cut-offs by district and compare a Z-score with historical UGC figures. Historical reference only, not an admission guarantee.",
  alternates: { canonical: "/university/sri-lanka/cutoffs" },
  openGraph: {
    title: "Sri Lanka University Cut-off Z-Scores by District (2025/2026) | StackPick",
    description: "Search 2025/2026 Sri Lankan university course cut-offs by district and compare a Z-score with historical UGC figures. Historical reference only, not an admission guarantee.",
    url: "/university/sri-lanka/cutoffs",
  },
};

export default function SriLankaCutoffsPage() {
  return (
    <main className="min-h-screen bg-white text-[#1D1D1F]">
      <div className="mx-auto max-w-[1120px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#6E6E73]">
          <Link href="/university">University</Link><span className="mx-2">/</span><Link href="/university/sri-lanka">Sri Lanka</Link><span className="mx-2">/</span><span>Historical cut-offs</span>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">SRI LANKA · 2025/2026 ADMISSION CYCLE</p>
        <h1 className="mt-4 max-w-[850px] text-4xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-6xl">Explore university cut-offs.</h1>
        <p className="mt-5 max-w-[740px] text-lg leading-8 text-[#6E6E73]">Compare your Z-score with the published historical figure for a course and district. This is a reference comparison, not an admission prediction.</p>
        <CutoffExplorer />
      </div>
    </main>
  );
}
