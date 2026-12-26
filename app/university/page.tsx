import Link from "next/link";
import { getPublishedCountries } from "@/lib/university/countries";

export const metadata = {
  title: "University admissions and course discovery",
  description: "Explore source-linked university admissions guidance, course directories and student planning tools. Start with Sri Lanka.",
  alternates: { canonical: "/university" },
  openGraph: { title: "University discovery | StackPick", description: "Explore courses and understand the evidence behind admissions guidance.", url: "/university" },
};

export default function UniversityHubPage() {
  const countries = getPublishedCountries();
  return (
    <div className="min-h-screen">
      <section className="edu-wrap edu-hero grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="edu-kicker">StackPick / University</p>
          <h1 className="edu-display mt-5">Find your next direction.</h1>
          <p className="edu-muted mt-6 max-w-xl text-lg leading-8">Explore degree options, understand entry conditions and build a shortlist you can take to your next conversation. Start with Sri Lanka or explore official international admission resources.</p>
          <Link href="/university/sri-lanka" className="edu-primary mt-7">Explore Sri Lanka <span aria-hidden="true">→</span></Link>
        </div>
        <aside className="edu-panel">
          <p className="text-sm font-semibold text-[#b5e9d8]">The student journey</p>
          <ol className="edu-steps mt-6 list-decimal">
            <li><h2 className="text-lg font-semibold">Understand requirements</h2><p className="mt-1 text-sm text-[#d0e4de]">Start with published minimum admission conditions.</p></li>
            <li><h2 className="text-lg font-semibold">Discover programmes</h2><p className="mt-1 text-sm text-[#d0e4de]">Browse institutions and source-linked course information.</p></li>
            <li><h2 className="text-lg font-semibold">Plan your next step</h2><p className="mt-1 text-sm text-[#d0e4de]">Compare options, save a shortlist and visit official sources.</p></li>
          </ol>
        </aside>
      </section>
      <section className="edu-wrap edu-section border-t border-[#d6e0dc]">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="edu-heading">Choose a country</h2><p className="edu-muted text-sm">{countries.length} available {countries.length === 1 ? "country" : "countries"}</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {countries.map(country => (
            <article key={country.code} className="edu-card">
              <p className="edu-kicker">{country.region}</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight">{country.name}</h3>
              <p className="edu-muted mt-3 text-sm leading-7">Explore the published institution and course directory, basic eligibility guidance and application planning. Course-specific eligibility and historical cut-offs remain under review.</p>
              {country.href && <Link href={country.href} className="edu-primary mt-6">Open country guide</Link>}
            </article>
          ))}
        </div>
        <p className="edu-muted mt-6 max-w-2xl text-sm leading-6">Full course directories and calculators require local data review. StackPick is independent and does not make admission decisions.</p>
      </section>
      <section className="edu-wrap edu-section"><div className="edu-card mb-6"><h2 className="edu-heading">Explore international study</h2><p className="edu-muted mt-3">Official admissions and funding resources for the UK, Australia, Canada, United States and Germany.</p><Link className="edu-primary mt-5" href="/university/international">Explore five countries</Link></div><Link href="/university/methodology" className="edu-secondary">How we verify educational information</Link></section>
    </div>
  );
}
