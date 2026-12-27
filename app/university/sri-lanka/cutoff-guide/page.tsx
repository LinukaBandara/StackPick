import Link from "next/link";

const path="/university/sri-lanka/cutoff-guide";
const site=process.env.NEXT_PUBLIC_SITE_URL||"https://www.stackpick.tech";
const ugc="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf";
const latest="https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf";

export const metadata={
 title:"Sri Lanka University Z-Score Cutoff Marks 2025/2026: UGC Guide",
 description:"Find the official Sri Lankan UGC cutoff marks, learn how to check your district and Z-score, and explore degree options after the 2025 A/L examination.",
 alternates:{canonical:path},
 openGraph:{title:"Sri Lanka University Z-Score Cutoff Marks: 2025/2026 Guide",description:"Official source links, district guidance and a practical historical Z-score comparison.",url:path,type:"article" as const,images:[{url:"/images/university-students.webp",alt:"Illustrative Sri Lankan university students"}]},
};
const breadcrumbs={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
 { "@type":"ListItem",position:1,name:"University",item:site+"/university"},
 { "@type":"ListItem",position:2,name:"Sri Lanka",item:site+"/university/sri-lanka"},
 { "@type":"ListItem",position:3,name:"Z-score cutoff guide",item:site+path},
]};
export default function CutoffGuide(){
 return <div className="edu-wrap edu-section">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbs).replace(/</g,"\\u003c")}}/>
  <nav aria-label="Breadcrumb" className="edu-muted text-sm"><Link href="/university">University</Link> / <Link href="/university/sri-lanka">Sri Lanka</Link> / Cutoff guide</nav>
  <div className="edu-app-intro mt-5">
   <p className="edu-eyebrow">UGC · 2025/2026 admissions</p>
   <h1 className="edu-display mt-4">Sri Lanka University Z-score <span className="edu-accent">cutoff marks.</span></h1>
   <p className="edu-muted mt-4 max-w-3xl leading-7">Understand the published university admission thresholds for the 2025/2026 academic year (2025 A/L examination), find the official tables, and use your results to research degree options.</p>
   <div className="edu-hero-actions mt-6 flex flex-wrap gap-3"><a className="edu-primary" href={latest}>Official 2025/2026 UGC cutoff PDF</a><Link className="edu-secondary" href="/university/sri-lanka/find">Enter my A/L results</Link></div>
  </div>
  <article className="mt-6 grid gap-5 max-w-4xl">
   <section className="edu-card"><h2 className="edu-heading">What is a university Z-score cutoff?</h2><p className="edu-muted mt-3 leading-7">The Department of Examinations calculates a student's Z-score from subject marks and the distribution of results for that examination. UGC published minimum Z-scores describe university selection thresholds for a particular admission cycle, programme and selection basis. They are not an official prediction for the next intake.</p><p className="edu-muted mt-3 leading-7">Use the exact cycle and programme when checking a cutoff. A handbook for a new admission year may contain tables from the preceding year.</p><a className="inline-block mt-3 font-semibold underline" href={ugc}>UGC handbook: sections 1.3 and 1.4</a></section>
   <section className="edu-card"><h2 className="edu-heading">How to check your district cutoff</h2><ol className="mt-4 list-decimal pl-5 space-y-3 leading-7"><li>Find the admission cycle corresponding to your A/L examination results.</li><li>Identify your district under the UGC admission rules, not simply your current address.</li><li>Confirm the exact degree and university in the official table; check the selection basis and any footnotes.</li><li>Compare your official Z-score with the applicable published number. If an entry is non-numeric, read the official explanation rather than treating it as zero.</li><li>Check course-specific subject, grade, language and aptitude conditions before applying.</li></ol><div className="mt-5 flex flex-wrap gap-3"><Link className="edu-secondary" href="/university/sri-lanka/z-score">Compare a historical cutoff</Link><Link className="edu-secondary" href="/university/sri-lanka/sources">Official archive of previous years</Link></div></section>
   <section className="edu-card"><h2 className="edu-heading">Can my Z-score tell me my admission chance?</h2><p className="edu-muted mt-3 leading-7">Not on its own. Available places, applicant performance, preferences, district allocation and programme-specific requirements affect selection. A score above a historical cutoff is useful context, but it does not guarantee admission. UGC encourages applicants to consider all eligible programmes in their preferred order rather than relying only on past thresholds.</p><p className="edu-muted mt-3 leading-7">The StackPick finder helps you explore degree titles and compare official values you enter. The percentage in a multi-year comparison describes the share of comparable numeric years you met; it is not a statistical probability of admission. Automatic admission probability is not available in the public version.</p></section>
   <section className="edu-card"><h2 className="edu-heading">Find degrees after A/L results</h2><p className="edu-muted mt-3 leading-7">Start with your stream, three subjects and results, admission district and Z-score. Browse degree options, verify the applicable UGC conditions, and save courses to your shortlist.</p><div className="mt-4 flex flex-wrap gap-3"><Link className="edu-primary" href="/university/sri-lanka/find">Find degree options</Link><Link className="edu-secondary" href="/university/sri-lanka/requirements">Subject requirements</Link><Link className="edu-secondary" href="/university/sri-lanka/courses">Course directory</Link><Link className="edu-secondary" href="/university/sri-lanka/degrees-after-al">Degrees by A/L stream</Link></div></section>
   <section className="edu-source-details"><h2 className="text-lg font-semibold">Sources and review date</h2><p className="edu-muted mt-2 text-sm leading-6">Reviewed 27 December 2026. Independent student guidance; confirm all application details with the UGC.</p><ul className="mt-3 space-y-2 text-sm"><li><a className="underline" href={latest}>UGC 2025/2026 final minimum Z-score table</a></li><li><a className="underline" href={ugc}>UGC 2025/2026 university admissions handbook</a></li><li><Link className="underline" href="/university/methodology">StackPick methodology and limitations</Link></li></ul></section>
  </article>
 </div>;
}
