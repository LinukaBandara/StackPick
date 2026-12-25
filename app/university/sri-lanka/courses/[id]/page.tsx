import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCourseIdentities,
  getCourseIdentityById,
} from "@/lib/university/sri-lanka/load-course-identities";
import { COURSE_IDENTITY_STATUS_LABEL } from "@/lib/university/sri-lanka/course-identity";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return getCourseIdentities().map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const course = getCourseIdentityById(id);
  if (!course) {
    return { title: "Course not found" };
  }
  return {
    title: `${course.courseTitle} · ${course.institutionName}`,
    description: `Identity listing for ${course.courseTitle} at ${course.institutionName} (${course.admissionAcademicYear}). Names only — no cut-offs or course-specific eligibility.`,
    alternates: { canonical: `/university/sri-lanka/courses/${course.id}` },
    robots: { index: true, follow: true },
  };
}

export default async function CourseIdentityDetailPage({ params }: PageProps) {
  const { id } = await params;
  const course = getCourseIdentityById(id);
  if (!course) notFound();

  const checkerHref = `/university/sri-lanka?course=${encodeURIComponent(course.id)}#minimum-check`;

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
          <Link href="/university/sri-lanka/courses" className="hover:text-[#001D39]">
            Courses
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#1D1D1F]">{course.courseTitle}</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">
          COURSE IDENTITY · {course.admissionAcademicYear}
        </p>
        <h1 className="mt-4 max-w-[850px] text-4xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-5xl">
          {course.courseTitle}
        </h1>
        <p className="mt-4 text-lg text-[#6E6E73]">{course.institutionName}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {course.aptitudeTest ? (
            <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-xs font-semibold text-[#6E6E73]">
              May need aptitude / practical test
            </span>
          ) : null}
          {course.allIslandMerit ? (
            <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-xs font-semibold text-[#6E6E73]">
              All-island merit listed in source table
            </span>
          ) : null}
          <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-xs font-semibold text-[#6E6E73]">
            Name listing only
          </span>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-[20px] border border-[#D2D2D7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
              Admission cycle
            </p>
            <p className="mt-2 text-base font-semibold">{course.admissionAcademicYear}</p>
            <p className="mt-1 text-sm text-[#6E6E73]">A/L examination year {course.examinationYear}</p>
          </div>
          <div className="rounded-[20px] border border-[#D2D2D7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
              Directory status
            </p>
            <p className="mt-2 text-sm leading-6 text-[#6E6E73]">{COURSE_IDENTITY_STATUS_LABEL}</p>
          </div>
        </div>

        <section className="mt-8 rounded-[22px] border border-[#D2D2D7] bg-[#F5F5F7] p-6">
          <h2 className="text-xl font-semibold tracking-[-0.03em]">What you can do next</h2>
          <p className="mt-3 text-sm leading-7 text-[#6E6E73]">
            StackPick does not yet publish a verified Uni-Code rule for this listing. You can still
            check the <strong className="font-semibold text-[#1D1D1F]">general UGC minimum conditions</strong>{" "}
            (three approved subjects, attempt limit, Common General Paper). That check is not a
            course-specific eligibility result and does not use district cut-offs.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={checkerHref}
              className="inline-flex rounded-full bg-[#001D39] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00305a]"
            >
              Check basic minimum conditions
            </Link>
            <Link
              href="/university/sri-lanka/requirements"
              className="inline-flex rounded-full border border-[#D2D2D7] bg-white px-5 py-2.5 text-sm font-semibold text-[#001D39]"
            >
              Faculty subject guidance
            </Link>
            <Link
              href="/university/sri-lanka/courses"
              className="inline-flex rounded-full border border-[#D2D2D7] bg-white px-5 py-2.5 text-sm font-semibold text-[#001D39]"
            >
              ← Back to directory
            </Link>
          </div>
        </section>

        <section className="mt-8 rounded-[22px] border border-[#D2D2D7] p-6">
          <h2 className="text-lg font-semibold">What this page is not</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6E6E73]">
            <li>Not a verified UGC Uni-Code entry (mapping still needs independent review).</li>
            <li>Not a course-specific subject or grade rule checker.</li>
            <li>Not a district cut-off explorer or admission prediction.</li>
            <li>Meeting basic minimums does not guarantee selection for this programme.</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
