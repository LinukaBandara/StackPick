import Link from "next/link";
import { sriLankaUGCInstitutions } from "@/lib/university/sri-lanka/institutions";
import {
  getCoursesForInstitution,
  INSTITUTION_KIND_LABEL,
} from "@/lib/university/sri-lanka/institution-helpers";
import CompareClient from "./CompareClient";

export const metadata = {
  title: "Compare Sri Lanka universities",
  description:
    "Compare up to three UGC state higher education institutions by type, location, course-pair count and official website. Identity data only — no cut-offs or rankings.",
  alternates: { canonical: "/university/sri-lanka/compare" },
};

export default function CompareUniversitiesPage() {
  const options = sriLankaUGCInstitutions.map((inst) => {
    const courses = getCoursesForInstitution(inst);
    return {
      id: inst.id,
      name: inst.name,
      abbreviation: inst.abbreviation,
      kindLabel: INSTITUTION_KIND_LABEL[inst.kind],
      location: inst.location,
      province: inst.province,
      officialWebsite: inst.officialWebsite,
      coursePairCount: courses.length,
      aptitudeCount: courses.filter((c) => c.aptitudeTest).length,
    };
  });

  return (
    <main className="min-h-screen bg-white text-[#1D1D1F]">
      <div className="mx-auto max-w-[1040px] px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[#6E6E73]">
          <Link href="/university" className="hover:text-[#001D39]">
            University
          </Link>
          <span className="mx-2">/</span>
          <Link href="/university/sri-lanka" className="hover:text-[#001D39]">
            Sri Lanka
          </Link>
          <span className="mx-2">/</span>
          <span>Compare</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">
          SRI LANKA · INSTITUTION COMPARE
        </p>
        <h1 className="mt-4 max-w-[800px] text-4xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-5xl">
          Compare universities side by side.
        </h1>
        <p className="mt-5 max-w-[680px] text-lg leading-8 text-[#6E6E73]">
          Pick up to three institutions. This uses verified directory fields only — type, location,
          course–institution pair counts and official websites. It is not a ranking and does not show
          cut-offs or admission chances.
        </p>

        <CompareClient options={options} />
      </div>
    </main>
  );
}
