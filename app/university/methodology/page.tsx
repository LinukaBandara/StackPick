import Link from "next/link";
export const metadata = { title: "University data and verification methodology", description: "Understand the sources, review status and limitations of StackPick University.", alternates: { canonical: "/university/methodology" } };
export default function MethodologyPage() {
  return <div className="edu-wrap edu-section max-w-3xl">
    <Link href="/university" className="edu-muted text-sm underline">University</Link>
    <h1 className="edu-display mt-5">Evidence before estimates.</h1>
    <p className="edu-muted mt-5 text-lg">A student's next step deserves careful information. StackPick provides guidance, not an official admission decision.</p>
    <div className="mt-8 grid gap-4">
      <section className="edu-card"><h2 className="text-xl font-semibold">What is available?</h2><p className="edu-muted mt-2">Institution and course identities, selected sourced programme fields, and general 2025/2026 eligibility guidance. Some course identities still need Uni-Code mapping and are not verified course requirements.</p></section>
      <section className="edu-card"><h2 className="text-xl font-semibold">What remains under review?</h2><p className="edu-muted mt-2">Cutoff values and programme-level rules require independent verification against official documents and a documented publication basis. We do not display probability estimates or treat missing values as a rejection.</p></section>
      <section className="edu-card"><h2 className="text-xl font-semibold">Source documents</h2><ul className="mt-3 list-disc space-y-3 pl-5 text-sm"><li><a className="underline" href="https://www.ugc.ac.lk/" target="_blank" rel="noreferrer">University Grants Commission</a></li><li><a className="underline" href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf" target="_blank" rel="noreferrer">2025/2026 admissions handbook</a></li><li><a className="underline" href="https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf" target="_blank" rel="noreferrer">Official historical cut-off document (2025 examination)</a></li></ul></section>
      <section className="edu-card"><h2 className="text-xl font-semibold">Historical source archive</h2><p className="edu-muted mt-2">Browse original cutoff documents by cycle, note syllabus differences and use manual comparison tools without saving academic scores.</p><Link className="mt-3 inline-block underline" href="/university/sri-lanka/sources">View official source archive</Link></section><section className="edu-card"><h2 className="text-xl font-semibold">Corrections and privacy</h2><p className="edu-muted mt-2">Report incorrect information with the affected page and official source via <Link href="/contact" className="underline">Contact</Link>. Do not send names, index numbers, results or other personal academic information. The shortlist stores public course IDs locally when you choose to save.</p></section>
    </div>
  </div>;
}
