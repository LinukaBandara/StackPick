import {notFound} from "next/navigation";
import Link from "next/link";
import {cutoffPreviewEnabled,type CutoffRecord} from "@/lib/university/sri-lanka/cutoff-preview";
import {getCourseIdentities} from "@/lib/university/sri-lanka/load-course-identities";
import dataset from "@/data/university/sri-lanka/ugc-cutoffs-2025-2026.json";
import pageMap from "@/data/university/sri-lanka/cutoff-preview-page-map.json";
import CutoffExplorer from "./CutoffExplorer";

// Explicit review preview only: default production remains unavailable.
export const dynamic="force-dynamic";
export const metadata={title:"Sri Lanka UGC historical cutoff explorer | 2025/2026 preview",description:"Compare historical minimum Z-scores from the attributed 2025/2026 transcription.",robots:{index:false,follow:false},alternates:{canonical:"/university/sri-lanka/cutoffs"}};
export default function CutoffsPage(){
 if(!cutoffPreviewEnabled(process.env))notFound();
 if(pageMap.rowPages.length!==dataset.courses.length)throw new Error("Cutoff source page map mismatch");
 const ids=new Map(getCourseIdentities().map(c=>[c.courseTitle+"\u0000"+c.institutionName,c.id]));
 const records:CutoffRecord[]=dataset.courses.map((c,i)=>({...c,id:ids.get(c.course+"\u0000"+c.university)??"",sourcePage:pageMap.rowPages[i]}));
 return <div className="edu-wrap edu-section">
  <Link href="/university/sri-lanka" className="edu-secondary">← Sri Lanka</Link>
  <section className="mt-7 grid gap-5 lg:grid-cols-[1.3fr_.7fr]"><div><p className="edu-kicker">2025/2026 · Review preview</p><h1 className="edu-display mt-3">Explore historical cut-offs.</h1><p className="edu-muted mt-5 text-lg max-w-2xl">Search courses and institutions, select your district and compare your score with the recorded historical figure. This is not an admission chance or eligibility prediction.</p></div><aside className="edu-panel"><p className="text-sm font-semibold text-[#b5e9d8]">Automated source cross-check</p><div className="mt-5 grid grid-cols-2 gap-4"><div><p className="edu-stat">260</p><p className="mt-2 text-sm">Course–institution pairs</p></div><div><p className="edu-stat">25</p><p className="mt-2 text-sm">Districts</p></div></div><p className="mt-4 text-sm leading-6 text-[#d0e4de]">All 6,500 score/NQC entries matched the independently extracted UGC PDF sequence. No cell-by-cell human review is claimed. Confirm the relevant programme and PDF page before relying on a value.</p></aside></section>
  <CutoffExplorer records={records} districts={dataset.districts}/>
  <div className="mt-6 flex flex-wrap gap-3"><Link className="edu-secondary" href="/university/sri-lanka/sources">Other years: official sources</Link><Link className="edu-secondary" href="/university/sri-lanka/history">Compare multiple years manually</Link></div>
 </div>;
}
