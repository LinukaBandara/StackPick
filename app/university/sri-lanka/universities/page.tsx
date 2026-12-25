import Link from "next/link";
import { sriLankaUGCInstitutions } from "@/lib/university/sri-lanka/institutions";

export const metadata = {
  title: "UGC State Universities and Higher Education Institutions in Sri Lanka",
  description:
    "Explore the 20 universities, campuses and higher education institutions listed in the University Grants Commission's 2025/2026 admissions handbook.",
  alternates: { canonical: "/university/sri-lanka/universities" },
};

export default function SriLankaInstitutionsPage() {
  return (
    <div className="min-h-screen bg-white text-[#1D1D1F]">
      <div className="mx-auto max-w-[1040px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#6E6E73]">
          <Link href="/university">University</Link>
          <span className="mx-2">/</span>
          <Link href="/university/sri-lanka">Sri Lanka</Link>
          <span className="mx-2">/</span>
          <span>Institutions</span>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">
          OFFICIAL UGC DIRECTORY · 2025/2026
        </p>
        <h1 className="mt-4 max-w-[800px] text-4xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-6xl">
          State universities and higher education institutions.
        </h1>
        <p className="mt-5 max-w-[700px] text-lg leading-8 text-[#6E6E73]">
          The following 20 institutions are listed in Section 7 of the UGC's 2025/2026 admissions
          handbook. This directory is a starting catalogue, not a complete course offering list.
        </p>

        <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
          <Link
            href="/university/sri-lanka/courses"
            className="inline-flex text-sm font-semibold text-[#001D39] hover:underline"
          >
            Browse course–institution pairs →
          </Link>
          <Link
            href="/university/sri-lanka/requirements"
            className="inline-flex text-sm font-semibold text-[#001D39] hover:underline"
          >
            Subject guidance →
          </Link>
          <Link
            href="/university/sri-lanka"
            className="inline-flex text-sm font-semibold text-[#001D39] hover:underline"
          >
            Minimum eligibility checker →
          </Link>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2">
          {sriLankaUGCInstitutions.map((item, index) => (
            <article key={item.id} className="rounded-[20px] border border-[#D2D2D7] p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#6E6E73]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 text-lg font-semibold tracking-[-0.025em]">{item.name}</h2>
                  <p className="mt-2 text-xs text-[#6E6E73]">
                    {item.kind === "university"
                      ? "University"
                      : item.kind === "campus"
                        ? "Campus"
                        : item.kind === "school"
                          ? "School"
                          : "Institute"}
                  </p>
                </div>
                <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-xs font-semibold text-[#6E6E73]">
                  {item.abbreviation}
                </span>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-xs leading-6 text-[#6E6E73]">
          Source: UGC Admissions Handbook 2025/2026, Section 7, printed page 171. Institution names are
          presented as a navigational directory; course availability and admission conditions must be
          checked separately against the relevant official course entry.
        </p>
        <a
          href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf"
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex text-sm font-semibold text-[#001D39] hover:underline"
        >
          Open official UGC handbook ↗
        </a>
      </div>
    </div>
  );
}
