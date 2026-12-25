import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCoursesForInstitution,
  getInstitutionBySlug,
  INSTITUTION_KIND_LABEL,
  listInstitutionIds,
} from "@/lib/university/sri-lanka/institution-helpers";
import { getOfficialWebsite } from "@/lib/university/sri-lanka/official-websites";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return listInstitutionIds().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) return { title: "Institution not found" };
  return {
    title: `${institution.name} · Sri Lanka UGC institutions`,
    description: `${institution.name} (${institution.abbreviation}) — ${INSTITUTION_KIND_LABEL[institution.kind]} listed in the UGC 2025/2026 admissions handbook. Course identity pairs only; no cut-offs or Uni-Code eligibility claims.`,
    alternates: { canonical: `/university/sri-lanka/universities/${institution.id}` },
  };
}

export default async function InstitutionProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const courses = getCoursesForInstitution(institution);
  const aptitudeCount = courses.filter((c) => c.aptitudeTest).length;
  const website = getOfficialWebsite(institution.id);

  return (
    <main className="min-h-screen bg-white text-[#1D1D1F]">
      <div className="mx-auto max-w-[1040px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#6E6E73]">
          <Link href="/university" className="hover:text-[#001D39]">University</Link>
          <span className="mx-2">/</span>
          <Link href="/university/sri-lanka" className="hover:text-[#001D39]">Sri Lanka</Link>
          <span className="mx-2">/</span>
          <Link href="/university/sri-lanka/universities" className="hover:text-[#001D39]">Institutions</Link>
          <span className="mx-2">/</span>
          <span className="text-[#1D1D1F]">{institution.name}</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">
          UGC DIRECTORY · 2025/2026 · {INSTITUTION_KIND_LABEL[institution.kind].toUpperCase()}
        </p>
        <h1 className="mt-4 max-w-[900px] text-4xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-5xl">
          {institution.name}
        </h1>
        <p className="mt-3 text-base text-[#6E6E73]">
          Abbreviation in handbook tables: <span className="font-semibold text-[#1D1D1F]">{institution.abbreviation}</span>
        </p>

        {website ? (
          <p className="mt-4 text-sm">
            <a href={website.url} target="_blank" rel="noreferrer" className="font-semibold text-[#001D39] hover:underline">
              Official website ↗
            </a>
            <span className="mt-1 block text-xs text-[#6E6E73]">
              Recorded from {website.sourceTitle} on {website.checkedOn}.
            </span>
          </p>
        ) : (
          <p className="mt-4 text-sm text-[#6E6E73]">
            Official website not yet recorded from a primary source.
          </p>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-[20px] border border-[#D2D2D7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">Type</p>
            <p className="mt-2 text-base font-semibold">{INSTITUTION_KIND_LABEL[institution.kind]}</p>
          </div>
          <div className="rounded-[20px] border border-[#D2D2D7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">Course–institution pairs</p>
            <p className="mt-2 text-base font-semibold">{courses.length}</p>
            <p className="mt-1 text-xs text-[#6E6E73]">From identity directory (names only)</p>
          </div>
          <div className="rounded-[20px] border border-[#D2D2D7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">Aptitude flagged</p>
            <p className="mt-2 text-base font-semibold">{aptitudeCount}</p>
            <p className="mt-1 text-xs text-[#6E6E73]">Confirm on official notices</p>
          </div>
        </div>

        <section className="mt-8 rounded-[22px] border border-[#D2D2D7] bg-[#F5F5F7] p-6">
          <h2 className="text-lg font-semibold tracking-[-0.02em]">What this profile includes</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#6E6E73]">
            <li>Institution identity as listed in the UGC 2025/2026 admissions handbook.</li>
            <li>Official website only when confirmed on the institution's own site.</li>
            <li>Course titles matched by exact institution name. Not verified Uni-Codes.</li>
            <li>No district cut-offs, no course-specific eligibility rules, and no admission predictions.</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/university/sri-lanka/courses" className="inline-flex rounded-full bg-[#001D39] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#00305a]">
              Browse all courses
            </Link>
            <Link href="/university/sri-lanka#minimum-check" className="inline-flex rounded-full border border-[#D2D2D7] bg-white px-5 py-2.5 text-sm font-semibold text-[#001D39]">
              Check basic minimums
            </Link>
            <a href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf" target="_blank" rel="noreferrer" className="inline-flex rounded-full border border-[#D2D2D7] bg-white px-5 py-2.5 text-sm font-semibold text-[#001D39]">
              UGC handbook ↗
            </a>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold tracking-[-0.03em]">Course–institution pairs ({courses.length})</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#6E6E73]">
            Matched by exact institution name. Detail pages are identity only.
          </p>
          {courses.length === 0 ? (
            <p className="mt-6 rounded-[20px] border border-dashed border-[#D2D2D7] p-8 text-center text-sm text-[#6E6E73]">
              No course identity rows matched this institution name. That does not mean the university
              offers no programmes — only that the identity extract did not list pairs under this exact name.
            </p>
          ) : (
            <ul className="mt-6 space-y-3">
              {courses.map((course) => (
                <li key={course.id} className="flex flex-col gap-2 rounded-[18px] border border-[#D2D2D7] p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-[#1D1D1F]">{course.courseTitle}</p>
                    <p className="mt-1 text-xs text-[#6E6E73]">
                      Cycle {course.admissionAcademicYear}
                      {course.aptitudeTest ? " · May need aptitude / practical test" : ""}
                    </p>
                  </div>
                  <Link href={`/university/sri-lanka/courses/${course.id}`} className="text-sm font-semibold text-[#001D39] hover:underline">
                    View course identity →
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-12 flex flex-wrap gap-x-7 gap-y-3">
          <Link href="/university/sri-lanka/universities" className="text-sm font-semibold text-[#001D39] hover:underline">
            ← All institutions
          </Link>
          <Link href="/university/sri-lanka" className="text-sm font-semibold text-[#001D39] hover:underline">
            Sri Lanka overview
          </Link>
        </section>
      </div>
    </main>
  );
}
