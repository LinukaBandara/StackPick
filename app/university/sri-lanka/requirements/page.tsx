import Link from "next/link";
import { sriLankaFacultyGuidance } from "@/lib/university/sri-lanka/faculty-guidance";

export const metadata = {
  title: "Sri Lanka University Course Subject Requirements",
  description:
    "Explore university-published A/L subject combinations for selected Sri Lankan undergraduate intakes, with original official source links and clear verification notes.",
  alternates: { canonical: "/university/sri-lanka/requirements" },
  openGraph: {
    title: "Sri Lanka University Course Subject Requirements | StackPick",
    description:
      "University-published A/L subject combinations with source links and verification notes.",
    url: "/university/sri-lanka/requirements",
  },
};

export default function SriLankaRequirementsPage() {
  return (
    <div className="edu-reference-page min-h-screen">
      <div className="edu-wrap edu-section">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#6E6E73]">
          <Link href="/university" className="hover:text-[#001D39]">
            University
          </Link>
          <span className="mx-2">/</span>
          <Link href="/university/sri-lanka" className="hover:text-[#001D39]">
            Sri Lanka
          </Link>
          <span className="mx-2">/</span>
          <span>Subject guidance</span>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">
          SRI LANKA · OFFICIAL UNIVERSITY SOURCES
        </p>
        <h1 className="edu-display mt-4 max-w-[900px]">
          Sri Lanka university A/L subject requirements.
        </h1>
        <p className="mt-5 max-w-[760px] text-lg leading-8 text-[#6E6E73]">
          A growing set of subject-combination references published by Sri Lankan university faculties.
          Each entry links directly to its source and is kept separate from UGC course-code eligibility
          until the admission-cycle mapping is independently confirmed.
        </p>

        <div className="mt-8 rounded-[20px] border border-[#D2D2D7] p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
            HOW TO READ THIS PAGE
          </p>
          <p className="mt-3 text-sm leading-7 text-[#6E6E73]">
            “Choose 1” means at least one subject from that group. “Choose 2” means two distinct subjects
            from the listed group. These are normalized summaries of faculty-published guidance, not
            official UGC Uni-Code determinations, admission guarantees or a complete national catalogue.
          </p>
        </div>

        <section className="mt-10 grid gap-4 md:grid-cols-2">
          {sriLankaFacultyGuidance.map((item, index) => (
            <article key={item.id} className="rounded-[22px] border border-[#D2D2D7] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-semibold text-[#6E6E73]">
                  {String(index + 1).padStart(2, "0")} / FACULTY GUIDANCE
                </p>
                <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-[11px] font-semibold text-[#6E6E73]">
                  {item.statusLabel}
                </span>
              </div>
              <h2 className="mt-4 text-xl font-semibold tracking-[-0.03em]">{item.intakeName}</h2>
              <p className="mt-2 text-sm leading-6 text-[#6E6E73]">{item.summary}</p>
              <div className="mt-5 space-y-4">
                {item.subjectGroups.map((group, groupIndex) => (
                  <div key={group.label + groupIndex}>
                    <p className="text-xs font-semibold text-[#1D1D1F]">
                      {group.label} · choose {group.choose}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {group.subjects.map((subject) => (
                        <span
                          key={subject}
                          className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-xs text-[#424245]"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-5 border-t border-[#E5E5E7] pt-4 text-xs leading-6 text-[#6E6E73]">
                {item.institution} · {item.faculty} · {item.sourceSection}
              </p>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm font-semibold text-[#001D39] hover:underline"
              >
                Check the university source ↗
              </a>
            </article>
          ))}
        </section>

        <section className="mt-12 rounded-[22px] bg-[#F5F5F7] p-6 sm:p-7">
          <h2 className="text-xl font-semibold tracking-[-0.03em]">What is not covered yet</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6E6E73]">
            <li>Confirmed current UGC Uni-Code mappings for these faculty intakes.</li>
            <li>All other Sri Lankan universities, courses and streams.</li>
            <li>
              Current-cycle confirmation for the University of Moratuwa Engineering Common subject
              guidance; its page references a 2024/2025 UGC handbook.
            </li>
            <li>Course-specific O/L conditions, aptitude tests and minimum grades.</li>
            <li>Independent confirmation that each faculty page is current for the relevant admission cycle.</li>
          </ul>
          <p className="mt-4 text-sm leading-7 text-[#6E6E73]">
            Do not use this page alone to decide whether to apply. Check the latest UGC admission notice
            and the university’s own current instructions.
          </p>
          <div className="mt-5 flex flex-wrap gap-5">
            <Link href="/university/sri-lanka/degrees-after-al" className="text-sm font-semibold text-[#001D39] hover:underline">Explore all six A/L streams →</Link>
            <a
              href="https://www.ugc.ac.lk/downloads/admissions/paperAdvertisement/year2026/EnglishAd-2.pdf"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-[#001D39] hover:underline"
            >
              UGC admission notice ↗
            </a>
            <Link href="/university/sri-lanka" className="text-sm font-semibold text-[#001D39] hover:underline">
              Sri Lanka admission guide →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
