import Link from "next/link";
import CourseDirectory from "./CourseDirectory";
import EligibilityResultCard from "@/components/university/EligibilityResultCard";
import { evaluateCourseDetailed } from "@/lib/university/sri-lanka/course-eligibility";
import {
  getCourseIdentities,
  getCourseIdentityInstitutions,
  getCourseIdentityStats,
} from "@/lib/university/sri-lanka/load-course-identities";

export const metadata = {
  title: "Sri Lanka University Courses Directory (2025/2026)",
  description:
    "Browse 260 UGC course–institution pairs for the 2025/2026 admission cycle. Identity directory only — no cut-off scores or eligibility decisions.",
  alternates: { canonical: "/university/sri-lanka/courses" },
  openGraph: {
    title: "Sri Lanka University Courses Directory | StackPick",
    description:
      "Search course titles and institutions for the 2025/2026 UGC cycle. No cut-off values published here.",
    url: "/university/sri-lanka/courses",
  },
};

export default function SriLankaCoursesPage() {
  const courses = getCourseIdentities();
  const institutions = getCourseIdentityInstitutions();
  const stats = getCourseIdentityStats();

  // Public registry is empty: demonstrate the safe unsupported state only.
  const unsupportedDemo = evaluateCourseDetailed(
    {
      admissionYear: "2025/2026",
      grades: {},
      generalMinimum: "eligible",
    },
    undefined
  );

  return (
    <main className="min-h-screen bg-white text-[#1D1D1F]">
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
          <span>Courses</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">
          SRI LANKA · COURSE IDENTITY DIRECTORY · {stats.admissionAcademicYear}
        </p>
        <h1 className="mt-4 max-w-[850px] text-4xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-6xl">
          Find a course and institution.
        </h1>
        <p className="mt-5 max-w-[760px] text-lg leading-8 text-[#6E6E73]">
          Search the {stats.total} course–institution pairs listed in the UGC 2025/2026 cut-off tables.
          This page shows names and support flags only. District cut-offs and course-specific eligibility
          remain under review and are not published as decisions here.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-[20px] border border-[#D2D2D7] p-4">
            <p className="text-xs font-semibold text-[#6E6E73]">Pairs</p>
            <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{stats.total}</p>
          </div>
          <div className="rounded-[20px] border border-[#D2D2D7] p-4">
            <p className="text-xs font-semibold text-[#6E6E73]">Institutions</p>
            <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{stats.institutions}</p>
          </div>
          <div className="rounded-[20px] border border-[#D2D2D7] p-4">
            <p className="text-xs font-semibold text-[#6E6E73]">Aptitude flagged</p>
            <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{stats.aptitudeTest}</p>
          </div>
        </div>

        <div className="mt-6 rounded-[20px] border border-[#D2D2D7] bg-[#F5F5F7] p-5">
          <p className="text-sm leading-7 text-[#6E6E73]">
            <strong className="font-semibold text-[#1D1D1F]">What this is not:</strong> an eligibility
            checker for individual Uni-Codes, a cut-off explorer, or a prediction tool. Meeting a
            historical cut-off or seeing a course listed here does not guarantee admission.
          </p>
        </div>

        <div className="mt-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
            Course-specific eligibility status
          </p>
          <EligibilityResultCard result={unsupportedDemo} />
        </div>

        <div className="mt-10">
          <CourseDirectory courses={courses} institutions={institutions} />
        </div>

        <section className="mt-12 flex flex-wrap gap-x-7 gap-y-3">
          <Link
            href="/university/sri-lanka"
            className="inline-flex text-sm font-semibold text-[#001D39] hover:underline"
          >
            ← Back to Sri Lanka guide
          </Link>
          <Link
            href="/university/sri-lanka/universities"
            className="inline-flex text-sm font-semibold text-[#001D39] hover:underline"
          >
            Institution directory →
          </Link>
          <Link
            href="/university/sri-lanka/requirements"
            className="inline-flex text-sm font-semibold text-[#001D39] hover:underline"
          >
            Subject guidance →
          </Link>
        </section>
      </div>
    </main>
  );
}
