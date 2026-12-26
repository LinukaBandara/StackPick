import Link from "next/link";
import SaveCourse from "@/components/university/SaveCourse";
import { notFound } from "next/navigation";
import {
  getCourseIdentities,
  getCourseIdentityById,
} from "@/lib/university/sri-lanka/load-course-identities";
import { COURSE_IDENTITY_STATUS_LABEL } from "@/lib/university/sri-lanka/course-identity";
import { sriLankaUGCInstitutions } from "@/lib/university/sri-lanka/institutions";
import { getProgrammeFieldsByCourseId } from "@/lib/university/sri-lanka/programme-fields";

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
    description: `Identity listing for ${course.courseTitle} at ${course.institutionName} (${course.admissionAcademicYear}). Programme fields shown only when verified against official sources.`,
    alternates: { canonical: `/university/sri-lanka/courses/${course.id}` },
    robots: { index: Boolean(getProgrammeFieldsByCourseId(id)), follow: true },
  };
}

function findInstitution(institutionName: string) {
  return sriLankaUGCInstitutions.find((i) => i.identityNames.includes(institutionName));
}

export default async function CourseIdentityDetailPage({ params }: PageProps) {
  const { id } = await params;
  const course = getCourseIdentityById(id);
  if (!course) notFound();

  const checkerHref = `/university/sri-lanka?course=${encodeURIComponent(course.id)}#minimum-check`;
  const institution = findInstitution(course.institutionName);
  const programme = getProgrammeFieldsByCourseId(course.id);
  const related = getCourseIdentities()
    .filter((c) => c.institutionName === course.institutionName && c.id !== course.id)
    .slice(0, 12);

  const fieldRows: { label: string; value?: string }[] = [
    { label: "Faculty / school", value: programme?.faculty },
    { label: "Qualification awarded", value: programme?.qualificationAwarded },
    { label: "Duration", value: programme?.duration },
    { label: "Study mode", value: programme?.studyMode },
    { label: "Campus / location", value: programme?.campusOrLocation },
  ];

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F]">
      <div className="mx-auto max-w-[1040px] px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[#6E6E73]">
          <Link href="/university" className="hover:text-[#001D39]">University</Link>
          <span className="mx-2">/</span>
          <Link href="/university/sri-lanka" className="hover:text-[#001D39]">Sri Lanka</Link>
          <span className="mx-2">/</span>
          <Link href="/university/sri-lanka/courses" className="hover:text-[#001D39]">Courses</Link>
          <span className="mx-2">/</span>
          <span className="text-[#1D1D1F]">{course.courseTitle}</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">
          COURSE IDENTITY · {course.admissionAcademicYear}
        </p>
        <h1 className="mt-4 max-w-[850px] text-4xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-5xl">
          {course.courseTitle}
        </h1>
        <p className="mt-4 text-lg text-[#6E6E73]">
          {institution ? (
            <Link href={`/university/sri-lanka/universities/${institution.id}`} className="font-semibold text-[#001D39] hover:underline">
              {course.institutionName}
            </Link>
          ) : (
            course.institutionName
          )}
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[20px] border border-[#D2D2D7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">Cycle</p>
            <p className="mt-2 text-base font-semibold">{course.admissionAcademicYear}</p>
            <p className="mt-1 text-xs text-[#6E6E73]">A/L examination {course.examinationYear}</p>
          </div>
          <div className="rounded-[20px] border border-[#D2D2D7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">Aptitude / practical</p>
            <p className="mt-2 text-base font-semibold">{course.aptitudeTest ? "Flagged in table" : "Not flagged in source table"}</p>
          </div>
          <div className="rounded-[20px] border border-[#D2D2D7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">All-island merit</p>
            <p className="mt-2 text-base font-semibold">{course.allIslandMerit ? "Flagged in table" : "Not flagged in source table"}</p>
          </div>
          <div className="rounded-[20px] border border-[#D2D2D7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">Programme data</p>
            <p className="mt-2 text-base font-semibold">
              {programme ? (programme.review === "verified" ? "Verified fields" : "Partial (sourced)") : "Not yet verified"}
            </p>
          </div>
        </div>

        <section className="mt-8 rounded-[22px] border border-[#D2D2D7] p-6">
          <h2 className="text-lg font-semibold tracking-[-0.02em]">Programme fields</h2>
          <p className="mt-2 text-sm leading-6 text-[#6E6E73]">
            Values appear only when confirmed on an official university or faculty page. Empty cells stay as “Not yet verified”. This is not course-specific A/L eligibility or a cut-off.
          </p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            {fieldRows.map((row) => (
              <div key={row.label} className="rounded-[16px] bg-[#F5F5F7] px-4 py-3">
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6E6E73]">{row.label}</dt>
                <dd className="mt-1 text-sm font-medium text-[#1D1D1F]">{row.value ?? "Not yet verified"}</dd>
              </div>
            ))}
            <div className="rounded-[16px] bg-[#F5F5F7] px-4 py-3 sm:col-span-2">
              <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6E6E73]">Official course / faculty page</dt>
              <dd className="mt-1 text-sm font-medium text-[#1D1D1F]">
                {programme?.officialCoursePage ? (
                  <a href={programme.officialCoursePage} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#001D39] hover:underline">
                    Open official page ↗
                  </a>
                ) : (
                  "Not yet verified"
                )}
              </dd>
            </div>
          </dl>
          {programme?.notes ? <p className="mt-4 text-sm leading-6 text-[#6E6E73]">{programme.notes}</p> : null}
          {programme?.sources?.length ? (
            <ul className="mt-3 space-y-1 text-xs text-[#6E6E73]">
              {programme.sources.map((s) => (
                <li key={s.url}>
                  Source:{" "}
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.label}</a>
                </li>
              ))}
              <li>Reviewed {programme.reviewedAt} · status: {programme.review}</li>
            </ul>
          ) : null}
        </section>

        <section className="mt-8 rounded-[22px] border border-[#D2D2D7] bg-[#F5F5F7] p-6">
          <h2 className="text-xl font-semibold tracking-[-0.03em]">What you can do next</h2>
          <p className="mt-3 text-sm leading-7 text-[#6E6E73]">
            Course-specific eligibility rules and Uni-Codes are not published until independently verified. You can still check{" "}
            <strong className="font-semibold text-[#1D1D1F]">general UGC minimum conditions</strong>. That is not a course-specific result and does not use district cut-offs.
          </p>
          <p className="mt-2 text-xs leading-5 text-[#86868B]">{COURSE_IDENTITY_STATUS_LABEL}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <SaveCourse id={course.id}/>
            <Link href="/university/sri-lanka/shortlist" className="edu-secondary">Compare degrees</Link>
            <Link href={checkerHref} className="inline-flex rounded-full bg-[#001D39] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00305a]">
              Check basic minimum conditions
            </Link>
            {institution ? (
              <Link href={`/university/sri-lanka/universities/${institution.id}`} className="inline-flex rounded-full border border-[#D2D2D7] bg-white px-5 py-2.5 text-sm font-semibold text-[#001D39]">
                Institution profile
              </Link>
            ) : null}
            <Link href="/university/sri-lanka/courses" className="inline-flex rounded-full border border-[#D2D2D7] bg-white px-5 py-2.5 text-sm font-semibold text-[#001D39]">
              ← Course directory
            </Link>
          </div>
        </section>

        {related.length > 0 ? (
          <section className="mt-10">
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">Other pairs at {course.institutionName}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.id}>
                  <Link href={`/university/sri-lanka/courses/${r.id}`} className="block rounded-[18px] border border-[#D2D2D7] p-4 hover:border-[#001D39]">
                    <p className="font-semibold text-[#1D1D1F]">{r.courseTitle}</p>
                    <p className="mt-1 text-xs text-[#6E6E73]">Cycle {r.admissionAcademicYear}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="mt-10 rounded-[22px] border border-[#D2D2D7] p-6">
          <h2 className="text-lg font-semibold">What this page is not</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6E6E73]">
            <li>Not a verified UGC Uni-Code eligibility rule set.</li>
            <li>Not a district cut-off explorer or admission prediction.</li>
            <li>Meeting basic minimums does not guarantee selection for this programme.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
