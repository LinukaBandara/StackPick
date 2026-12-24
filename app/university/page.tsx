import Link from "next/link";

export const metadata = {
  title: "University Admissions & Course Matching",
  description: "Explore university admission guidance by country, starting with Sri Lanka G.C.E. Advanced Level admissions and official source references.",
  alternates: { canonical: "/university" },
  openGraph: {
    title: "University Admissions & Course Matching | StackPick",
    description: "Explore university admission guidance by country, starting with Sri Lanka G.C.E. Advanced Level admissions and official source references.",
    url: "/university",
  },
};

const countries = [
  { name: "Sri Lanka", detail: "G.C.E. Advanced Level · Z-score · UGC course requirements", href: "/university/sri-lanka", status: "Available first" },
  { name: "India", detail: "JEE · NEET · CUET · counselling ranks", status: "Planned" },
  { name: "Australia", detail: "ATAR · selection ranks · prerequisites", status: "Planned" },
  { name: "United Kingdom", detail: "A-levels · UCAS tariff · course requirements", status: "Planned" },
  { name: "Canada", detail: "Provincial grades · prerequisites · pathways", status: "Planned" },
  { name: "United States", detail: "GPA · test information · college fit", status: "Planned" },
];

export default function UniversityHomePage() {
  return <div className="min-h-screen bg-white text-[#1D1D1F]">
    <section className="mx-auto max-w-[1120px] px-5 pb-16 pt-16 sm:px-8 sm:pt-24">
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6E73]">STACKPICK · UNIVERSITY</p>
      <h1 className="max-w-[780px] text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-7xl">Your results have possibilities.</h1>
      <p className="mt-6 max-w-[620px] text-lg leading-8 text-[#6E6E73] sm:text-xl">Understand admission requirements, explore courses and compare your results with verified historical information — with the source and limitations made clear.</p>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link href="/university/sri-lanka" className="inline-flex min-h-12 items-center rounded-full bg-[#001D39] px-6 text-sm font-semibold text-white transition hover:bg-[#002b52]">Explore Sri Lanka admissions <span className="ml-3" aria-hidden="true">→</span></Link>
        <span className="text-sm text-[#6E6E73]">Starting with official UGC information</span>
      </div>
    </section>
    <section className="border-t border-[#E5E5E7] bg-[#F5F5F7]">
      <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E6E73]">COUNTRIES</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Start with your education system.</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#6E6E73]">Each country will use its own official admissions rules and calculation method. We will not apply one country’s model to another.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => <div key={country.name} className="min-h-[170px] rounded-[22px] border border-[#D2D2D7] bg-white p-6">
            <div className="flex items-center justify-between gap-3"><h3 className="text-xl font-semibold tracking-[-0.03em]">{country.name}</h3><span className="text-[11px] font-medium text-[#6E6E73]">{country.status}</span></div>
            <p className="mt-3 text-sm leading-6 text-[#6E6E73]">{country.detail}</p>
            {country.href ? <Link href={country.href} className="mt-6 inline-flex text-sm font-semibold text-[#001D39] hover:underline">Explore admissions →</Link> : <p className="mt-6 text-sm font-medium text-[#6E6E73]">In the roadmap</p>}
          </div>)}
        </div>
      </div>
    </section>
    <section className="mx-auto max-w-[1120px] px-5 py-12 sm:px-8"><p className="max-w-3xl text-sm leading-7 text-[#6E6E73]">StackPick University is an independent guidance tool, not an admissions authority. Final eligibility, selection and placement decisions are made by the relevant official institutions. Every published dataset will identify its source, academic year and verification status.</p></section>
  </div>;
}
