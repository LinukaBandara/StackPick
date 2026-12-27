import Link from "next/link";

export const metadata = {
  title: "Sri Lanka University Admissions Guide (UGC 2025/2026)",
  description:
    "Practical orientation to the UGC undergraduate admissions process for Sri Lanka — with links to the official handbook and notices. Not a substitute for official instructions.",
  alternates: { canonical: "/university/sri-lanka/guide" },
};

const OFFICIAL = [
  {
    title: "UGC Student Handbook 2025/2026 (English)",
    href: "https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf",
    note: "Primary official rules for the admission academic year based on the 2025 A/L examination.",
  },
  {
    title: "UGC admission notice (English)",
    href: "https://www.ugc.ac.lk/downloads/admissions/paperAdvertisement/year2026/EnglishAd-2.pdf",
    note: "Public notice for the relevant intake. Confirm dates and instructions on the official PDF.",
  },
  {
    title: "University Grants Commission",
    href: "https://www.ugc.ac.lk/",
    note: "Central authority for state university undergraduate admissions policy in Sri Lanka.",
  },
];

const STEPS = [
  { n:"00", title:"Explore degrees by A/L stream", body:"Understand the six A/L streams and how to check exact course prerequisites before choosing programmes.", href:"/university/sri-lanka/degrees-after-al", linkLabel:"Explore degrees after A/L", external:false },
  {
    n: "01",
    title: "Confirm minimum eligibility",
    body: "Check the published UGC minimum conditions in the current handbook. StackPick offers a basic guidance checker — not an official decision.",
    href: "/university/sri-lanka#minimum-check",
    linkLabel: "Open minimum checker",
    external: false,
  },
  {
    n: "02",
    title: "Understand course requirements",
    body: "Each programme may have subject combinations, O/L conditions, or aptitude tests. StackPick only shows verified extracts when available.",
    href: "/university/sri-lanka/requirements",
    linkLabel: "Subject guidance",
    external: false,
  },
  {
    n: "03",
    title: "Explore courses and institutions",
    body: "Browse course–institution pairs and institution profiles. These lists do not publish district cut-offs or selection guarantees.",
    href: "/university/sri-lanka/courses",
    linkLabel: "Course directory",
    external: false,
  },
  {
    n: "04",
    title: "Follow the official application process",
    body: "Application windows, preference order, documents and selection are defined by the UGC and universities.",
    href: "https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf",
    linkLabel: "Open UGC handbook",
    external: true,
  },
];

export default function SriLankaAdmissionsGuidePage() {
  return (
    <div className="edu-reference-page min-h-screen">
      <div className="edu-wrap edu-section">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#6E6E73]">
          <Link href="/university" className="hover:text-[#001D39]">University</Link>
          <span className="mx-2">/</span>
          <Link href="/university/sri-lanka" className="hover:text-[#001D39]">Sri Lanka</Link>
          <span className="mx-2">/</span>
          <span>Admissions guide</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">
          SRI LANKA · ORIENTATION · NOT AN OFFICIAL HANDBOOK
        </p>
        <h1 className="edu-display mt-4 max-w-[900px]">
          How to approach UGC undergraduate admissions.
        </h1>
        <p className="mt-5 max-w-[720px] text-lg leading-8 text-[#6E6E73]">
          This page organises the student journey and points to official sources. It does not replace
          the UGC handbook, university notices, or the online application system.
        </p>

        <div className="mt-10 grid gap-4">
          {STEPS.map((step) => (
            <article key={step.n} className="rounded-[22px] border border-[#D2D2D7] p-5 sm:p-6">
              <p className="text-xs font-semibold text-[#6E6E73]">{step.n}</p>
              <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em]">{step.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#6E6E73]">{step.body}</p>
              {step.external ? (
                <a href={step.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold text-[#001D39] hover:underline">
                  {step.linkLabel} ↗
                </a>
              ) : (
                <Link href={step.href} className="mt-4 inline-flex text-sm font-semibold text-[#001D39] hover:underline">
                  {step.linkLabel} →
                </Link>
              )}
            </article>
          ))}
        </div>

        <section className="mt-12 rounded-[22px] border border-[#D2D2D7] p-5 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-[-0.03em]">Your personal degree research checklist</h2>
          <p className="mt-3 text-sm leading-7 text-[#424245]">Use this as a preparation guide, not as a list of mandatory documents or formal eligibility conditions. Always follow the current official handbook and notices for your intake.</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              ["Collect your results", "Keep your actual A/L subjects and grades, examination year, district and Z-score available for checking. Do not share identification details unnecessarily."],
              ["Explore plausible pathways", "Note degree interests, course names and institutions. Check exact programme-specific requirements against official information."],
              ["Research missing evidence", "Mark a course as needing further research if its criteria are unclear. Missing data does not mean eligible or ineligible."],
              ["Review the official instructions", "Confirm deadlines, preference rules, supporting documents and any separate aptitude-test notices before applying."],
            ].map(([title, body]) => (
              <li key={title} className="rounded-[18px] bg-[#F5F5F7] p-4"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#424245]">{body}</p></li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/university/sri-lanka/planner" className="rounded-full bg-[#001D39] px-5 py-3 text-sm font-semibold text-white">Open pathway planner</Link>
            <Link href="/university/resources" className="rounded-full border border-[#D2D2D7] px-5 py-3 text-sm font-semibold text-[#001D39]">Student research templates</Link>
          </div>
          <p className="mt-4 text-xs leading-6 text-[#424245]">A historical Z-score comparison is not a selection probability. The planner supports research and does not make the official admissions decision.</p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-[-0.03em]">Official sources</h2>
          <ul className="mt-6 space-y-4">
            {OFFICIAL.map((item) => (
              <li key={item.href} className="rounded-[18px] border border-[#D2D2D7] p-5">
                <a href={item.href} target="_blank" rel="noreferrer" className="text-base font-semibold text-[#001D39] hover:underline">
                  {item.title} ↗
                </a>
                <p className="mt-2 text-sm leading-6 text-[#6E6E73]">{item.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 rounded-[22px] bg-[#F5F5F7] p-6">
          <h2 className="text-lg font-semibold">What StackPick will not claim</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6E6E73]">
            <li>Guaranteed selection or admission probabilities.</li>
            <li>Course-specific eligibility results without independently verified Uni-Code rules.</li>
            <li>Scholarship amounts or deadlines that have not passed the publication gate.</li>
            <li>Historical district cut-offs as current thresholds (explorer remains gated).</li>
          </ul>
          <Link href="/university/sri-lanka/scholarships" className="mt-5 inline-flex text-sm font-semibold text-[#001D39] hover:underline">
            Scholarship status →
          </Link>
        </section>
      </div>
    </div>
  );
}
