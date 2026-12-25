import Link from "next/link";
import {
  getCountryCoverageSummary,
  UNIVERSITY_COUNTRIES,
} from "@/lib/university/countries";

export const metadata = {
  title: "University Admissions & Course Matching",
  description:
    "Explore university admission guidance by country, starting with Sri Lanka G.C.E. Advanced Level admissions and official source references. Coverage is published only where verified.",
  alternates: { canonical: "/university" },
  openGraph: {
    title: "University Admissions & Course Matching | StackPick",
    description:
      "Explore university admission guidance by country, starting with Sri Lanka. Honest coverage status — no invented directories.",
    url: "/university",
  },
};

const STATUS_LABEL: Record<string, string> = {
  implemented: "Available",
  published: "Published",
  not_started: "Roadmap",
  researching: "Researching",
  data_collected: "Data collected",
  source_verified: "Source verified",
  tested: "Tested",
  blocked: "Blocked",
};

export default function UniversityHubPage() {
  const summary = getCountryCoverageSummary();
  const primary = UNIVERSITY_COUNTRIES.filter((c) => c.href);
  const roadmap = UNIVERSITY_COUNTRIES.filter((c) => !c.href);

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F]">
      <section className="border-b border-[#E5E5E7] bg-[#F5F5F7]">
        <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">
            STACKPICK UNIVERSITY
          </p>
          <h1 className="mt-4 max-w-[820px] text-4xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-6xl">
            University guidance grounded in official sources.
          </h1>
          <p className="mt-5 max-w-[680px] text-lg leading-8 text-[#6E6E73]">
            Start with Sri Lanka — the flagship country implementation. Other markets appear in the
            roadmap only after verified data exists. We do not invent universities, requirements, or
            cut-offs to fill a map.
          </p>
          <p className="mt-4 text-sm text-[#6E6E73]">
            Coverage: {summary.withPublicHub} public hub · {summary.totalTracked} countries tracked ·{" "}
            {summary.notStarted} not started
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8">
        <h2 className="text-2xl font-semibold tracking-[-0.03em]">Available now</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {primary.map((country) => (
            <div
              key={country.code}
              className="rounded-[24px] border border-[#D2D2D7] bg-white p-6 sm:p-7"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
                {STATUS_LABEL[country.status] ?? country.status} · {country.region}
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{country.name}</h3>
              <p className="mt-3 text-sm leading-6 text-[#6E6E73]">{country.summary}</p>
              {country.gaps.length > 0 ? (
                <p className="mt-3 text-xs leading-5 text-[#86868B]">
                  Gaps: {country.gaps.slice(0, 2).join(" · ")}
                </p>
              ) : null}
              {country.href ? (
                <Link
                  href={country.href}
                  className="mt-6 inline-flex text-sm font-semibold text-[#001D39] hover:underline"
                >
                  Explore admissions →
                </Link>
              ) : null}
            </div>
          ))}
        </div>

        <h2 className="mt-14 text-2xl font-semibold tracking-[-0.03em]">Roadmap countries</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6E6E73]">
          Listed for planning only. No public university directories or eligibility tools until sources
          are verified.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {roadmap.map((country) => (
            <div key={country.code} className="rounded-[20px] border border-[#D2D2D7] p-5">
              <p className="text-xs font-semibold text-[#6E6E73]">
                {STATUS_LABEL[country.status]} · {country.region}
              </p>
              <h3 className="mt-2 text-base font-semibold">{country.name}</h3>
              <p className="mt-2 text-xs leading-5 text-[#6E6E73]">{country.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1120px] px-5 pb-16 sm:px-8">
        <p className="max-w-3xl text-sm leading-7 text-[#6E6E73]">
          StackPick University is an independent guidance tool, not an admissions authority. Final
          eligibility, selection and placement decisions are made by the relevant official
          institutions. Every published dataset identifies its source, academic year and verification
          status.
        </p>
      </section>
    </div>
  );
}
