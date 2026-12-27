import StudentIcon from "@/components/university/StudentIcon";
import Link from "next/link";
import { sriLankaUGCInstitutions } from "@/lib/university/sri-lanka/institutions";
import { INSTITUTION_KIND_LABEL } from "@/lib/university/sri-lanka/institution-helpers";

export const metadata = {
  title: "UGC State Universities and Higher Education Institutions in Sri Lanka",
  description:
    "Explore the 20 universities, campuses and higher education institutions listed in the University Grants Commission's 2025/2026 admissions handbook.",
  alternates: { canonical: "/university/sri-lanka/universities" },
};

export default function SriLankaInstitutionsPage() {
  return (
    <div className="min-h-screen">
      <div className="edu-wrap edu-section">
        <nav aria-label="Breadcrumb" className="mb-6 edu-muted text-sm">
          <Link href="/university" className="hover:text-[#001D39]">University</Link>
          <span className="mx-2">/</span>
          <Link href="/university/sri-lanka" className="hover:text-[#001D39]">Sri Lanka</Link>
          <span className="mx-2">/</span>
          <span>Institutions</span>
        </nav>
        <p className="edu-eyebrow">OFFICIAL UGC DIRECTORY · 2025/2026</p>
        <h1 className="edu-display mt-5 max-w-[900px]">
          Explore <span className="edu-accent">Sri Lanka’s universities.</span>
        </h1>
        <p className="mt-5 max-w-[700px] text-lg leading-8 edu-muted">
          The following 20 institutions are listed in the UGC 2025/2026 admissions handbook. Open a
          profile for linked course–institution pairs from the identity directory. This is a catalogue,
          not a complete offering list or eligibility tool.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
          <Link href="/university/sri-lanka/courses" className="inline-flex text-sm font-semibold text-[#001D39] hover:underline">Browse course–institution pairs →</Link>
          <Link href="/university/sri-lanka/compare" className="inline-flex text-sm font-semibold text-[#001D39] hover:underline">Compare universities →</Link>
          <Link href="/university/sri-lanka/guide" className="inline-flex text-sm font-semibold text-[#001D39] hover:underline">Admissions guide →</Link>
          <Link href="/university/sri-lanka/scholarships" className="inline-flex text-sm font-semibold text-[#001D39] hover:underline">Scholarships →</Link>
        </div>
        <div className="mt-8 edu-directory-grid">
          {sriLankaUGCInstitutions.map(item => (
            <article key={item.id} className="edu-card transition hover:border-[#a79cb9] hover:shadow-sm">
              <span className="edu-course-icon"><StudentIcon name="campus"/></span><Link href={`/university/sri-lanka/universities/${item.id}`} className="group block">
                <p className="text-xs font-semibold edu-muted">
                  {INSTITUTION_KIND_LABEL[item.kind]}
                </p>
                <h2 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-[#1D1D1F] group-hover:text-[#001D39]">{item.name}</h2>
                <p className="mt-2 text-sm edu-muted">
                  {item.location} · {item.province} Province
                </p>
                <p className="mt-1 text-xs edu-muted">Abbreviation: {item.abbreviation}</p>
                <span className="mt-4 inline-flex text-xs font-semibold text-[#001D39] group-hover:underline">View institution profile →</span>
              </Link>
              <a href={item.officialWebsite} target="_blank" rel="noopener noreferrer"
                aria-label={`Visit the official website of ${item.name} (opens in a new tab)`}
                className="mt-4 inline-flex rounded-full border border-[#D2D2D7] px-4 py-2 text-xs font-semibold text-[#001D39] transition hover:border-[#001D39] hover:bg-[#F5F5F7]">
                Official website ↗
              </a>
            </article>
          ))}
        </div>
        <p className="mt-10 text-xs leading-6 edu-muted">
          Institution identities: UGC Student Handbook 2025/2026 (English). Official website links
          are sourced from the Ministry of Higher Education directory or the institution's own
          parent-unit directory. Locations from the MOHE universities address list. Website links do not imply endorsement or verify admissions claims.
        </p>
      </div>
    </div>
  );
}
