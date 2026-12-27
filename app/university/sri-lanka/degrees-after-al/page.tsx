import Link from "next/link";

const path = "/university/sri-lanka/degrees-after-al";
const handbook = "https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf";
const notice = "https://www.ugc.ac.lk/downloads/admissions/paperAdvertisement/year2026/EnglishAd-2.pdf";
const streams = [
  {name:"Arts", description:"Research arts, humanities and related courses. Check the specific approved subject combination, additional requirements and language of instruction for each programme."},
  {name:"Commerce", description:"Explore the relevant commerce and management pathways. Compare each programme's approved A/L subjects rather than relying on its title alone."},
  {name:"Biological Science", description:"Research biological science and health-related degrees. Some programmes have higher minimum subject grades or other requirements, so three general passes do not establish eligibility."},
  {name:"Physical Science", description:"Explore physical science and engineering-related routes. Confirm the required mathematics and science combination for the specific university course."},
  {name:"Engineering Technology", description:"Review the Engineering Technology stream section and its programme-specific prerequisites. Do not assume every engineering degree accepts the same stream."},
  {name:"Biosystems Technology", description:"Review the Biosystems Technology stream section and the individual entry rules for each course. Confirm the exact approved subjects and any further selection conditions."},
];
export const metadata = {
  title:"Degrees After A/L in Sri Lanka: University Courses by Stream",
  description:"Explore Sri Lankan university pathways after A/L by Arts, Commerce, Biological Science, Physical Science, Engineering Technology and Biosystems Technology. Official UGC 2025/2026 guidance.",
  alternates:{canonical:path},
  openGraph:{title:"Degrees After A/L in Sri Lanka",description:"Explore the six A/L streams, official course requirements, and next steps after your results.",url:path},
};
export default function DegreesAfterAL(){
  return <div className="edu-wrap edu-section">
    <nav aria-label="Breadcrumb" className="edu-muted text-sm"><Link href="/university">University</Link> / <Link href="/university/sri-lanka">Sri Lanka</Link> / Degrees after A/L</nav>
    <header className="edu-app-intro mt-5">
      <p className="edu-eyebrow">UGC · 2025/2026 admission cycle</p>
      <h1 className="edu-display mt-4">Degrees after <span className="edu-accent">A/L in Sri Lanka.</span></h1>
      <p className="edu-muted mt-4 max-w-3xl leading-7">Start with your examination stream, then check the approved subjects, grades and other entry conditions for individual course–university choices. The UGC handbook groups courses under six main A/L streams, with additional routes and programme-specific rules.</p>
      <div className="edu-hero-actions mt-6 flex flex-wrap gap-3"><Link className="edu-primary" href="/university/sri-lanka/find">Enter my A/L results</Link><a className="edu-secondary" href={handbook}>Official UGC handbook</a></div>
    </header>
    <section className="mt-8"><h2 className="edu-heading">Explore the six A/L streams</h2><p className="edu-muted mt-2 leading-7">These are research starting points, not a comprehensive list of eligible degrees or a selection prediction. See UGC handbook sections 2.1 and 2.2 for course titles and prerequisites.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">{streams.map(stream=><article key={stream.name} className="edu-card"><h3 className="text-xl font-semibold">{stream.name}</h3><p className="edu-muted mt-3 leading-7">{stream.description}</p></article>)}</div>
    </section>
    <section className="edu-card mt-6"><h2 className="edu-heading">How to check university eligibility after A/L</h2>
      <ol className="mt-4 list-decimal space-y-3 pl-5 leading-7">
        <li>Use the official results and admission cycle: the 2025/2026 handbook relates to the 2025 A/L examination.</li>
        <li>Check the general minimums. The official notice specifies passes at S grade or above in three approved subjects in one sitting, within three attempts, and at least 30% in the Common General Paper, subject to the full rules.</li>
        <li>Check the exact course's subject and grade conditions, any required O/L qualifications, language and aptitude tests, plus the applicable selection basis.</li>
        <li>Use the official UGC Z-score table for the relevant district and cycle as context. A past threshold is not an admission guarantee.</li>
        <li>Make a shortlist based on your interests, verified conditions, study location and other practical needs. Consult the official handbook and notices before applying.</li>
      </ol>
      <div className="mt-5 flex flex-wrap gap-3"><Link className="edu-secondary" href="/university/sri-lanka/requirements">Subject requirements</Link><Link className="edu-secondary" href="/university/sri-lanka/cutoff-guide">Z-score cutoff guide</Link><Link className="edu-secondary" href="/university/sri-lanka/courses">Course directory</Link><Link className="edu-secondary" href="/university/sri-lanka/planner">Degree pathway planner</Link></div>
    </section>
    <section className="edu-card mt-6"><h2 className="edu-heading">Does StackPick calculate my admission probability?</h2><p className="edu-muted mt-3 leading-7">No. The public finder assists course discovery and general minimum checks. Historical comparison uses official numbers you enter; meeting a previous cutoff does not establish a statistical probability of admission. Exact programme eligibility and selection remain for the official authorities to determine.</p><Link className="edu-secondary mt-4" href="/university/sri-lanka/guide">Read the application guide</Link></section>
    <section className="edu-source-details mt-6"><h2 className="text-lg font-semibold">Official sources</h2><p className="edu-muted mt-2 text-sm">Reviewed 27 December 2026. Independent educational orientation, not an official admission decision.</p><ul className="mt-3 space-y-2 text-sm"><li><a className="underline" href={handbook}>UGC Handbook 2025/2026, sections 1 and 2</a></li><li><a className="underline" href={notice}>UGC official admission notice</a></li><li><Link className="underline" href="/university/methodology">Source and verification methodology</Link></li></ul></section>
  </div>;
}
