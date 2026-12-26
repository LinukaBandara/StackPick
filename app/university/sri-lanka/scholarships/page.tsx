import Link from "next/link";
import {
  assertNoUnsourcedPublishedScholarships,
  getPublishedScholarships,
} from "@/lib/university/sri-lanka/scholarships";

export const metadata = {
  title: "Sri Lanka University Scholarships",
  description:
    "Scholarship listings for Sri Lankan university students appear only after an official source is verified. No awards are published yet.",
  alternates: { canonical: "/university/sri-lanka/scholarships" },
  robots: { index: getPublishedScholarships().length > 0, follow: true },
};

export default function SriLankaScholarshipsPage() {
  assertNoUnsourcedPublishedScholarships();
  const published = getPublishedScholarships();

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F]">
      <div className="mx-auto max-w-[1040px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#6E6E73]">
          <Link href="/university" className="hover:text-[#001D39]">
            University
          </Link>
          <span className="mx-2">/</span>
          <Link href="/university/sri-lanka" className="hover:text-[#001D39]">
            Sri Lanka
          </Link>
          <span className="mx-2">/</span>
          <span>Scholarships</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">
          SRI LANKA · SCHOLARSHIPS · SOURCE GATE
        </p>
        <h1 className="mt-4 max-w-[850px] text-4xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-5xl">
          Financial support, only when it is verified.
        </h1>
        <p className="mt-5 max-w-[720px] text-lg leading-8 text-[#6E6E73]">
          StackPick does not list award amounts, deadlines, or eligibility until an official provider
          page has been recorded. Draft notes never appear here.
        </p>

        <p className="mt-8 text-sm font-semibold text-[#1D1D1F]" aria-live="polite">
          Published scholarships: {published.length}
        </p>

        {published.length === 0 ? (
          <section className="mt-4 rounded-[22px] border border-dashed border-[#D2D2D7] p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-[-0.02em]">Nothing is published yet</h2>
            <p className="mt-3 text-sm leading-7 text-[#6E6E73]">
              Government bursaries, university grants, and private awards will be added one record at a
              time, each with a source URL, verification date, and publication status. Until then, use
              the official authorities below.
            </p>
          </section>
        ) : (
          <ul className="mt-6 space-y-4">
            {published.map((item) => (
              <li key={item.id} className="rounded-[20px] border border-[#D2D2D7] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6E6E73]">
                  {item.kind} · verified {item.lastVerifiedOn}
                </p>
                <h2 className="mt-2 text-lg font-semibold">{item.name}</h2>
                <p className="mt-1 text-sm text-[#6E6E73]">{item.provider}</p>
                <p className="mt-3 text-sm leading-6 text-[#1D1D1F]">{item.eligibilitySummary}</p>
                {item.awardValue ? (
                  <p className="mt-2 text-sm text-[#6E6E73]">Award: {item.awardValue}</p>
                ) : null}
                {item.applicationDeadline ? (
                  <p className="mt-1 text-sm text-[#6E6E73]">Deadline: {item.applicationDeadline}</p>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-4">
                  <a
                    href={item.applicationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-[#001D39] hover:underline"
                  >
                    Application ↗
                  </a>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold text-[#001D39] hover:underline"
                  >
                    Source ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}

        <section className="mt-12">
          <h2 className="text-2xl font-semibold tracking-[-0.03em]">Where to check officially</h2>
          <p className="mt-3 text-sm leading-6 text-[#6E6E73]">Students can contact their institution’s welfare office to ask about available financial support. For example, <a className="underline" href="https://welfare.sjp.ac.lk/contact/">University of Sri Jayewardenepura Student Welfare Division</a>. Confirm any award details directly.</p>
          <ul className="mt-6 space-y-4">
            <li className="rounded-[18px] border border-[#D2D2D7] p-5">
              <a
                href="https://www.ugc.ac.lk/"
                target="_blank"
                rel="noreferrer"
                className="text-base font-semibold text-[#001D39] hover:underline"
              >
                University Grants Commission ↗
              </a>
              <p className="mt-2 text-sm leading-6 text-[#6E6E73]">
                Central body for state university undergraduate policy. Confirm any bursary notice on
                the UGC site rather than a summary.
              </p>
            </li>
            <li className="rounded-[18px] border border-[#D2D2D7] p-5">
              <a
                href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-base font-semibold text-[#001D39] hover:underline"
              >
                UGC Student Handbook 2025/2026 ↗
              </a>
              <p className="mt-2 text-sm leading-6 text-[#6E6E73]">
                Official admissions handbook for the current cycle. Financial-support sections, if any,
                remain in the PDF until extracted and reviewed.
              </p>
            </li>
          </ul>
        </section>

        <section className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
          <Link href="/university/sri-lanka/guide" className="text-sm font-semibold text-[#001D39] hover:underline">
            Admissions guide →
          </Link>
          <Link href="/university/sri-lanka" className="text-sm font-semibold text-[#001D39] hover:underline">
            ← Sri Lanka overview
          </Link>
        </section>
      </div>
    </div>
  );
}
