import Link from "next/link";
import ManualComparison from "./ManualComparison";
export const metadata={title:"Historical Z-score comparison | Sri Lanka",description:"Compare a manually entered historical UGC cutoff without an admission prediction.",robots:{index:false,follow:true},alternates:{canonical:"/university/sri-lanka/z-score"}};
export default function ZScorePage(){
 return <div className="edu-wrap edu-section">
 <Link className="edu-secondary" href="/university/sri-lanka">← Sri Lanka</Link>
 <h1 className="edu-display mt-6">Understand your Z-score.</h1>
 <p className="edu-muted mt-5 max-w-2xl text-lg">Past admission thresholds help you understand historical selection. They do not establish your eligibility or future selection.</p>
 <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.2fr]"><aside className="edu-panel"><h2 className="text-xl font-semibold">Start with the official UGC table</h2><ol className="edu-steps mt-6 list-decimal text-[#d0e4de]"><li>Choose the relevant academic year.</li><li>Confirm the exact programme and institution.</li><li>Find the appropriate district and selection basis.</li><li>Check for footnotes or non-numeric entries.</li></ol><a className="mt-5 inline-flex font-semibold underline text-white" href="https://www.ugc.ac.lk/">Visit University Grants Commission</a><a className="mt-4 block font-semibold underline text-white" href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf">2025/2026 handbook (section 9: 2024/2025 historical tables)</a><p className="mt-4 text-sm text-[#d0e4de]">The StackPick bulk explorer remains unavailable while data review and publication rights are pending.</p></aside><ManualComparison/></div>
 <div className="mt-8 flex flex-wrap gap-3"><Link className="edu-primary" href="/university/sri-lanka/history">Compare multiple years</Link><Link className="edu-secondary" href="/university/sri-lanka/sources">Official source archive</Link><Link className="edu-secondary" href="/university/sri-lanka/courses">Browse programmes</Link><Link className="edu-secondary" href="/university/sri-lanka/cutoff-guide">UGC Z-score cutoff guide</Link></div>
 </div>;
}
