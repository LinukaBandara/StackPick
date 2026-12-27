import {notFound} from "next/navigation";
import Link from "next/link";
import {cutoffPreviewEnabled} from "@/lib/university/sri-lanka/cutoff-preview";
import dataset from "@/data/university/sri-lanka/ugc-cutoffs-2025-2026.json";
import CutoffExplorer from "./CutoffExplorer";

// Explicit review preview only: default production remains unavailable.
export const dynamic="force-dynamic";
export const metadata={title:"Sri Lanka UGC historical cutoff explorer | 2025/2026 preview",description:"Compare historical minimum Z-scores from the attributed 2025/2026 transcription.",robots:{index:false,follow:false},alternates:{canonical:"/university/sri-lanka/cutoffs"}};
export default function CutoffsPage(){
 if(!cutoffPreviewEnabled(process.env))notFound();
 return <div className="edu-wrap edu-section">
  <Link href="/university/sri-lanka" className="edu-match-back edu-muted text-sm underline">← Sri Lanka</Link>
  <section className="edu-journey-header mt-4"><div><p className="edu-eyebrow">2025/2026 · Review preview</p><h1 className="edu-display mt-4">Find your <span className="edu-accent">university matches.</span></h1><p className="edu-muted mt-3 text-sm max-w-2xl leading-6">A few simple steps to explore your historical cutoff matches.</p></div></section>
  <CutoffExplorer districts={dataset.districts}/>
  <details className="edu-source-details mt-6"><summary>Data coverage and verification</summary><div className="mt-4"><p className="text-sm font-semibold text-[#5037a4]">2025/2026 source coverage</p><div className="mt-5 flex flex-wrap gap-8"><div><strong>260</strong><p className="edu-muted mt-2 text-sm">Course–institution pairs</p></div><div><strong>25</strong><p className="edu-muted mt-2 text-sm">Districts</p></div></div><p className="edu-muted mt-5 text-sm leading-6">6,500 score/NQC entries automatically cross-checked against the official PDF sequence. Not human-reviewed or an admission guarantee.</p></div></details>
  <div className="mt-6 flex flex-wrap gap-3"><Link className="edu-secondary" href="/university/sri-lanka/sources">Official sources</Link></div>
 </div>;
}
