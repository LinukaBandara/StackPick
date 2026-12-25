import Link from "next/link";
import { sriLankaUGCInstitutions } from "@/lib/university/sri-lanka/institutions";
import {
  getCoursesForInstitution,
  INSTITUTION_KIND_LABEL,
} from "@/lib/university/sri-lanka/institution-helpers";

export const metadata = {
  title: "Compare Sri Lankan universities",
  description:
    "Compare two UGC institutions using verified identity fields only: type, official website, and course-identity count. No rankings or admission scores.",
  alternates: { canonical: "/university/sri-lanka/compare" },
};

type Search = { left?: string; right?: string };

export default async function CompareInstitutionsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const { left, right } = await searchParams;
  const a = sriLankaUGCInstitutions.find((i) => i.id === left);
  const b = sriLankaUGCInstitutions.find((i) => i.id === right);

  const rows = (item: NonNullable<typeof a> | undefined) => {
    if (!item) return null;
    const courses = getCoursesForInstitution(item);
    return {
      item,
      courses: courses.length,
      aptitude: courses.filter((c) => c.aptitudeTest).length,
    };
  };
  const leftRow = rows(a);
  const rightRow = rows(b);

  return (
    <main className="min-h-screen bg-white text-[#1D1D1F]">
      <div className="mx-auto max-w-[1040px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#6E6E73]">
          <Link href="/university" className="hover:text-[#001D39]">University</Link>
          <span className="mx-2">/</span>
          <Link href="/university/sri-lanka" className="hover:text-[#001D39]">Sri Lanka</Link>
          <span className="mx-2">/</span>
          <span>Compare</span>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">SRI LANKA · NO RANKINGS</p>
        <h1 className="mt-4 max-w-[860px] text-4xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-5xl">
          Compare two institutions.
        </h1>
        <p className="mt-5 max-w-[720px] text-lg leading-8 text-[#6E6E73]">
          Only fields StackPick has verified: institution type, official website, and how many course
          identity rows match the institution name. This is not a quality ranking and not a cutoff comparison.
        </p>

        <form className="mt-8 grid gap-4 sm:grid-cols-2" method="get">
          <label className="text-sm font-semibold">
            First institution
            <select name="left" defaultValue={left ?? ""} className="mt-2 w-full rounded-2xl border border-[#D2D2D7] px-4 py-3 text-sm font-normal">
              <option value="">Select</option>
              {sriLankaUGCInstitutions.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold">
            Second institution
            <select name="right" defaultValue={right ?? ""} className="mt-2 w-full rounded-2xl border border-[#D2D2D7] px-4 py-3 text-sm font-normal">
              <option value="">Select</option>
              {sriLankaUGCInstitutions.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="sm:col-span-2 w-fit rounded-full bg-[#001D39] px-5 py-2.5 text-sm font-semibold text-white">
            Compare
          </button>
        </form>

        {leftRow && rightRow ? (
          <div className="mt-10 overflow-x-auto rounded-[22px] border border-[#D2D2D7]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Side-by-side institution facts</caption>
              <thead className="bg-[#F5F5F7] text-xs uppercase tracking-[0.08em] text-[#6E6E73]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Field</th>
                  <th className="px-4 py-3 font-semibold">{leftRow.item.abbreviation}</th>
                  <th className="px-4 py-3 font-semibold">{rightRow.item.abbreviation}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-[#E5E5E7]">
                  <th className="px-4 py-3 font-medium">Name</th>
                  <td className="px-4 py-3">{leftRow.item.name}</td>
                  <td className="px-4 py-3">{rightRow.item.name}</td>
                </tr>
                <tr className="border-t border-[#E5E5E7]">
                  <th className="px-4 py-3 font-medium">Type</th>
                  <td className="px-4 py-3">{INSTITUTION_KIND_LABEL[leftRow.item.kind]}</td>
                  <td className="px-4 py-3">{INSTITUTION_KIND_LABEL[rightRow.item.kind]}</td>
                </tr>
                <tr className="border-t border-[#E5E5E7]">
                  <th className="px-4 py-3 font-medium">Official website</th>
                  <td className="px-4 py-3"><a className="font-semibold text-[#001D39] hover:underline" href={leftRow.item.officialWebsite} target="_blank" rel="noreferrer">Open ↗</a></td>
                  <td className="px-4 py-3"><a className="font-semibold text-[#001D39] hover:underline" href={rightRow.item.officialWebsite} target="_blank" rel="noreferrer">Open ↗</a></td>
                </tr>
                <tr className="border-t border-[#E5E5E7]">
                  <th className="px-4 py-3 font-medium">Course identity rows</th>
                  <td className="px-4 py-3">{leftRow.courses}</td>
                  <td className="px-4 py-3">{rightRow.courses}</td>
                </tr>
                <tr className="border-t border-[#E5E5E7]">
                  <th className="px-4 py-3 font-medium">Aptitude flags in identity list</th>
                  <td className="px-4 py-3">{leftRow.aptitude}</td>
                  <td className="px-4 py-3">{rightRow.aptitude}</td>
                </tr>
                <tr className="border-t border-[#E5E5E7]">
                  <th className="px-4 py-3 font-medium">Profile</th>
                  <td className="px-4 py-3"><Link className="font-semibold text-[#001D39] hover:underline" href={`/university/sri-lanka/universities/${leftRow.item.id}`}>Open</Link></td>
                  <td className="px-4 py-3"><Link className="font-semibold text-[#001D39] hover:underline" href={`/university/sri-lanka/universities/${rightRow.item.id}`}>Open</Link></td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mt-8 text-sm text-[#6E6E73]">Choose two institutions to see a comparison.</p>
        )}

        <p className="mt-8 text-xs leading-6 text-[#6E6E73]">
          Tuition, rankings, cut-offs, and selection chances are not shown because they are not verified for publication.
        </p>
      </div>
    </main>
  );
}
