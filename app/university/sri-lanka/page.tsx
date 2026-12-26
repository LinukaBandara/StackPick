import Link from "next/link";
import EligibilityCheck from "./EligibilityCheck";
import {cutoffPreviewEnabled} from "@/lib/university/sri-lanka/cutoff-preview";
import { normalizeCheckerLanguage } from "@/lib/university/sri-lanka/checker-language";
import { getCourseIdentityById, getCourseIdentityStats } from "@/lib/university/sri-lanka/load-course-identities";
import { sriLankaUGCInstitutions } from "@/lib/university/sri-lanka/institutions";

export const metadata = {
  title: "Sri Lanka A/L University Admission & Course Finder",
  description: "Explore Sri Lankan university course listings, check general UGC minimum conditions, compare degrees and plan your application. Source-linked guidance for the 2025/2026 cycle.",
  alternates: { canonical: "/university/sri-lanka" },
  openGraph: { title: "Sri Lanka University Finder | StackPick", description: "Explore degree options and check general admission conditions.", url: "/university/sri-lanka" },
};

const destinations = [
  { title: "Find a degree", text: "Search course titles, institutions and aptitude flags.", href: "/university/sri-lanka/courses", action: "Browse courses" },
  { title: "Explore institutions", text: "Find campuses and official university websites.", href: "/university/sri-lanka/universities", action: "Browse universities" },
  { title: "Compare & shortlist", text: "Compare up to three degrees and plan your next steps on this device.", href: "/university/sri-lanka/shortlist", action: "Open planner" },
  { title: "2025/2026 Z-score", text: "Compare your score with the published cutoff on your device.", href: "/university/sri-lanka/z-score", action: "Compare a score" },
  { title: "Official admission sources", text: "Find the 2025/2026 UGC publication and optional archive.", href: "/university/sri-lanka/sources", action: "Open sources" },
  { title: "Language guidance", text: "Starter guidance in English, Sinhala and Tamil.", href: "/university/sri-lanka/languages", action: "Choose language" },
  { title: "Application guide", text: "Understand the admissions process and check official notices.", href: "/university/sri-lanka/guide", action: "Read guide" },
] as const;

export default async function SriLankaUniversityPage({ searchParams }: { searchParams?: Promise<{ course?: string; lang?: string }> }) {
  const params = searchParams ? await searchParams : {};
  const identity = typeof params.course === "string" ? getCourseIdentityById(params.course) : undefined;
  const courseContext = identity ? { id: identity.id, courseTitle: identity.courseTitle, institutionName: identity.institutionName } : null;
  const stats = getCourseIdentityStats();
  const preview = cutoffPreviewEnabled(process.env);
  return (
    <div className="min-h-screen">
      <section className="edu-wrap edu-hero">
        <nav aria-label="Breadcrumb" className="edu-muted mb-6 text-sm"><Link className="underline" href="/university">University</Link><span> / Sri Lanka</span></nav>
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="edu-kicker">Sri Lanka · Admission cycle {stats.admissionAcademicYear}</p>
            <h1 className="edu-display mt-4">Your results.<br/>Your next direction.</h1>
            <p className="edu-muted mt-5 max-w-xl text-lg leading-8">Make sense of your university options. Check general entry conditions, explore degrees and build a shortlist at your own pace.</p>
            <div className="mt-7 flex flex-wrap gap-3"><a href="#minimum-check" className="edu-primary">Check basic eligibility</a><Link className="edu-secondary" href="/university/sri-lanka/courses">Explore degrees</Link>{preview&&<Link className="edu-secondary" href="/university/sri-lanka/cutoffs">Explore 2025/2026 cutoffs</Link>}</div>
            <p className="edu-muted mt-4 text-sm">No account required. Your check answers stay in this browser.</p>
          </div>
          <aside className="edu-panel">
            <p className="text-sm font-semibold text-[#b5e9d8]">What you can explore now</p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="border-r border-[#537871]"><p className="edu-stat">{stats.total}</p><p className="mt-1 text-sm text-[#d0e4de]">Course–institution listings</p></div>
              <div><p className="edu-stat">{sriLankaUGCInstitutions.length}</p><p className="mt-1 text-sm text-[#d0e4de]">Institution identities</p></div>
            </div>
            <div className="mt-6 border-t border-[#537871] pt-5">
              <h2 className="text-lg font-semibold">Information you can trust</h2>
              <p className="mt-2 text-sm leading-6 text-[#d0e4de]">Directory identities are provisional. Course-specific requirements are not fully verified. {preview?"The 2025/2026 cutoff preview is source-linked and automatically cross-checked.":"The 2025/2026 cutoff explorer awaits publication approval."} A published cutoff is not an admission guarantee.</p>
              <Link href="/university/methodology" className="mt-4 inline-block text-sm font-semibold underline underline-offset-4">View methodology</Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="edu-wrap edu-section border-t border-[#d6e0dc]">
        <h2 className="edu-heading">Start where you are</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map(d => <article key={d.href} className="edu-card flex flex-col"><h3 className="text-lg font-semibold">{d.title}</h3><p className="edu-muted mt-2 flex-1 text-sm leading-6">{d.text}</p><Link className="mt-5 text-sm font-semibold text-[#0d4c55] underline underline-offset-4" href={d.href}>{d.action}</Link></article>)}
        </div>
      </section>
      <section className="edu-wrap edu-section grid items-start gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <EligibilityCheck courseContext={courseContext} initialLanguage={normalizeCheckerLanguage(params.lang)}/>
        <div className="edu-card">
          <h2 className="edu-heading">Three separate questions</h2>
          <ol className="mt-5 space-y-5 text-sm">
            <li><strong>1. Basic minimums</strong><p className="edu-muted mt-1">General UGC conditions for the specified cycle.</p></li>
            <li><strong>2. Course requirements</strong><p className="edu-muted mt-1">Specific subjects, aptitude tests and additional conditions. Verified rules are pending.</p></li>
            <li><strong>3. Published cutoff comparison</strong><p className="edu-muted mt-1">Use the published 2025/2026 value for the correct programme and selection basis. This is not a future admission prediction.</p></li>
          </ol>
          <a className="edu-secondary mt-6" href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf" target="_blank" rel="noreferrer">Official UGC handbook</a>
        </div>
      </section>
    </div>
  );
}
