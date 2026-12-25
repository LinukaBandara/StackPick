import Link from "next/link";
import EligibilityCheck from "./EligibilityCheck";
import { getCourseIdentityById } from "@/lib/university/sri-lanka/load-course-identities";

export const metadata = {
  title: "Sri Lanka A/L University Admission Guide",
  description:
    "Understand Sri Lanka UGC minimum admission conditions, Z-scores, district rules and historical cut-offs using official source references.",
  alternates: { canonical: "/university/sri-lanka" },
  openGraph: {
    title: "Sri Lanka A/L University Admission Guide | StackPick",
    description:
      "Understand Sri Lanka UGC minimum admission conditions, Z-scores, district rules and historical cut-offs using official source references.",
    url: "/university/sri-lanka",
  },
};

type PageProps = {
  searchParams?: Promise<{ course?: string }>;
};

export default async function SriLankaUniversityPage({ searchParams }: PageProps) {
  const params = searchParams ? await searchParams : {};
  const courseId = typeof params.course === "string" ? params.course : "";
  const identity = courseId ? getCourseIdentityById(courseId) : undefined;
  const courseContext = identity
    ? {
        id: identity.id,
        courseTitle: identity.courseTitle,
        institutionName: identity.institutionName,
      }
    : null;

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F]">
      <div className="mx-auto max-w-[1040px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#6E6E73]">
          <Link href="/university" className="hover:text-[#001D39]">
            University
          </Link>
          <span className="mx-2">/</span>
          <span>Sri Lanka</span>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">
          SRI LANKA · G.C.E. ADVANCED LEVEL
        </p>
        <h1 className="mt-4 max-w-[800px] text-4xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-6xl">
          Understand your university options.
        </h1>
        <p className="mt-5 max-w-[680px] text-lg leading-8 text-[#6E6E73]">
          Start with the official minimum requirements. Explore the institution and course directories and
          subject guidance. Course-level selection estimates are not yet available.
        </p>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <EligibilityCheck courseContext={courseContext} />
          <aside className="h-fit rounded-[24px] bg-[#F5F5F7] p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
              IMPORTANT TO KNOW
            </p>
            <h2 className="mt-3 text-xl font-semibold tracking-[-0.03em]">
              A past cut-off is a guide, not a promise.
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#6E6E73]">
              The UGC explains that Z-scores and course cut-offs can change with yearly student
              performance, course demand, available places and district population. Use previous-year
              cut-offs as context only.
            </p>
            <a
              href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex text-sm font-semibold text-[#001D39] hover:underline"
            >
              Read the official UGC handbook ↗
            </a>
          </aside>
        </div>
        <section className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
          <Link
            href="/university/sri-lanka/courses"
            className="inline-flex text-sm font-semibold text-[#001D39] hover:underline"
          >
            Browse course–institution directory →
          </Link>
          <Link
            href="/university/sri-lanka/universities"
            className="inline-flex text-sm font-semibold text-[#001D39] hover:underline"
          >
            Explore the official UGC institution directory →
          </Link>
          <Link
            href="/university/sri-lanka/requirements"
            className="inline-flex text-sm font-semibold text-[#001D39] hover:underline"
          >
            Explore university subject guidance →
          </Link>
        </section>
        <section className="mt-16 border-t border-[#E5E5E7] pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
            HOW ADMISSION WORKS
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
            Three things must be checked separately.
          </h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {[
              [
                "01",
                "Minimum eligibility",
                "Approved subject grades, attempt limits, Common General Paper and other current UGC conditions.",
              ],
              [
                "02",
                "Course requirements",
                "The subjects and any additional requirements for each individual course and university.",
              ],
              [
                "03",
                "Selection competitiveness",
                "Your Z-score compared with the correct course, district and admission-year cut-off information.",
              ],
            ].map(([n, t, b]) => (
              <article key={n} className="rounded-[20px] border border-[#D2D2D7] p-5">
                <p className="text-xs font-semibold text-[#6E6E73]">{n}</p>
                <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6E6E73]">{b}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="mt-14 rounded-[24px] border border-[#D2D2D7] p-6 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-[-0.04em]">Data status</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#6E6E73]">
            The current UGC 2025/2026 handbook is based on the 2025 G.C.E. A/L examination and includes
            previous-year cut-off tables for guidance. We treat those as historical reference data, not
            current-year selection thresholds. Each course requirement and cut-off row must be checked
            against the relevant official document before appearing in results.
          </p>
          <p className="mt-4 text-sm leading-6 text-[#6E6E73]">
            No chance percentage or Safe / Target / Reach label is shown until the underlying data and
            method pass verification.
          </p>
          <a
            href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex text-sm font-semibold text-[#001D39] hover:underline"
          >
            Open official source document ↗
          </a>
        </section>
      </div>
    </div>
  );
}
