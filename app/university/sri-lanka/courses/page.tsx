import Link from "next/link";
import CourseDirectory from "./CourseDirectory";
import {verifiedProgrammeFields} from "@/lib/university/sri-lanka/programme-fields";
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
  const evidence = Object.fromEntries(verifiedProgrammeFields.map(p=>[p.courseIdentityId,{review:p.review,duration:p.duration,qualification:p.qualificationAwarded,faculty:p.faculty,url:p.officialCoursePage}]));

  return (
    <div className="min-h-screen">
      <div className="edu-wrap edu-section">
        <nav aria-label="Breadcrumb" className="mb-6 edu-muted text-sm">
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

        <p className="edu-eyebrow">
          SRI LANKA · {stats.admissionAcademicYear}
        </p>
        <h1 className="edu-display mt-5 max-w-[850px]">
          Sri Lanka university <span className="edu-accent">course directory.</span>
        </h1>
        <p className="edu-muted mt-3 max-w-[760px] text-base leading-6">
          Explore {stats.total} course–institution listings from the UGC 2025/2026 tables. Confirm official requirements before applying.
        </p>

        <div className="mt-5">
          <CourseDirectory courses={courses} institutions={institutions} evidence={evidence} />
        </div>

        <details className="edu-source-details mt-6"><summary>About this directory and its coverage</summary>        <div className="edu-strip mt-4">
          <div>
            <p className="text-xs font-semibold text-[#6E6E73]">Pairs</p>
            <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{stats.total}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#6E6E73]">Institutions</p>
            <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{stats.institutions}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#6E6E73]">Aptitude flagged</p>
            <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{stats.aptitudeTest}</p>
          </div>
        </div>

        <div className="mt-4 rounded-[20px] bg-[#ece6fa] p-5">
          <p className="edu-muted text-sm leading-7">
            <strong className="font-semibold text-[#1D1D1F]">What this is not:</strong> an eligibility
            checker, a cut-off explorer, or a prediction tool. Meeting a historical cut-off or seeing a
            course listed here does not guarantee admission.
          </p>
        </div>

</details>
        <section className="mt-12 flex flex-wrap gap-x-7 gap-y-3">
          <Link href="/university/sri-lanka/degrees-after-al" className="inline-flex text-sm font-semibold text-[#001D39] hover:underline">Degrees by A/L stream →</Link>
          <Link href="/university/sri-lanka/find" className="inline-flex text-sm font-semibold text-[#001D39] hover:underline">A/L results finder →</Link>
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
    </div>
  );
}
