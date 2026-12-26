import Link from "next/link";
import sources from "@/data/university/sri-lanka/historical-sources.json";
export const metadata = {
 title:"Official Sri Lanka UGC Z-score source archive",
 description:"Find the original UGC minimum Z-score publications by academic year, with syllabus and source availability notes.",
 alternates:{canonical:"/university/sri-lanka/sources"}
};
export default function SourceArchive() {
 const count=sources.filter(s=>s.url).length;
 return <div className="edu-wrap edu-section">
  <Link className="edu-secondary" href="/university/sri-lanka">← Sri Lanka</Link>
  <div className="mt-7 grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
   <div><h1 className="edu-display">Go straight to the source.</h1><p className="edu-muted mt-5 max-w-2xl text-lg">Original University Grants Commission historical cutoff documents, organized by admission cycle. Check the programme, district, footnotes and syllabus in the PDF.</p></div>
   <aside className="edu-panel"><p className="edu-stat">{count} of {sources.length}</p><p className="mt-2 text-[#d0e4de]">Academic cycles with a located official cutoff document. Links do not imply publication approval or verified extracted values. Some syllabus editions may still be missing.</p></aside>
  </div>
  <div className="mt-6 flex flex-wrap gap-3"><Link className="edu-primary" href="/university/sri-lanka/history">Compare multiple years</Link><Link className="edu-secondary" href="/university/sri-lanka/z-score">Compare one year</Link></div>
  <h2 className="edu-heading mt-10">Historical documents</h2>
  <ul className="mt-5 grid gap-4 sm:grid-cols-2">{sources.map(s=><li key={s.year} className="edu-card"><p className="edu-kicker">{s.url?"Official source located":"Source unavailable"}</p><h3 className="mt-2 text-2xl font-semibold">{s.year}</h3><p className="edu-muted mt-2 text-sm capitalize">{s.scope}</p>{s.format==="scanned"&&<p className="edu-muted mt-2 text-sm">Image-only tables: read the PDF directly; numeric transcription is still under review.</p>}{s.url?<a className="edu-secondary mt-4" href={s.url}>Open {s.year} UGC PDF</a>:<p className="edu-muted mt-4 text-sm">No detailed table available in this archive. Do not substitute another year.</p>}</li>)}</ul>
  <section className="edu-card mt-6"><h2 className="text-xl font-semibold">Current-cycle requirements</h2><p className="edu-muted mt-2">The historical tables are separate from the handbook’s rules for general eligibility, programme prerequisites and application instructions.</p><a className="edu-secondary mt-4" href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf">2025/2026 official handbook</a><p className="mt-4"><Link className="underline" href="/university/methodology">Read our verification methodology</Link></p></section>
 </div>;
}
