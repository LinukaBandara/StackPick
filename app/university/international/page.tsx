import Link from "next/link";
import StudentHeroImage from "@/components/university/StudentHeroImage";
import StudentIcon from "@/components/university/StudentIcon";
import { INTERNATIONAL_GUIDES } from "@/lib/university/international-guides";
export const metadata = {
  title: "Study Abroad: International Undergraduate University Guides",
  description: "Explore official sources for undergraduate study in the UK, Australia, Canada, United States, Germany, Ireland, Netherlands and New Zealand.",
  alternates:{canonical:"/university/international"},
};
export default function InternationalPage() {
  return <div className="edu-wrap edu-section">
    <Link href="/university" className="edu-muted text-sm underline">← University</Link>
    <div className="edu-hero-editorial edu-international-intro mt-4"><div className="edu-app-intro"><h1 className="edu-display">Study abroad: <span className="edu-accent">university guides.</span></h1><p className="edu-muted mt-4 max-w-xl text-base leading-6">Explore eight study destinations, official university directories and funding guidance.</p></div><StudentHeroImage scene="international"/></div>
    <div className="mt-6 edu-country-grid">
      {INTERNATIONAL_GUIDES.map(g=><article className="edu-feature" key={g.slug}>
        <span className="edu-feature-icon"><StudentIcon name="globe"/></span><p className="edu-eyebrow mt-4 self-start">{g.region}</p><h2 className="mt-3 text-2xl font-semibold">{g.name}</h2>
        <p className="edu-muted mb-5 mt-3 leading-7">{g.introduction}</p>
        <Link className="edu-secondary mt-auto self-start" href={"/university/international/"+g.slug}>Explore {g.name}</Link>
      </article>)}
    </div>
    <section className="edu-card mt-6"><h2 className="edu-heading">Compare study destinations before applying</h2><p className="edu-muted mt-3 leading-7">Start with the official directories for each country, then check individual entry qualifications, course language, tuition and living costs, application dates and available funding. These country guides are separate from Sri Lankan UGC admissions. Confirm the current requirements with the university and relevant official authorities.</p><div className="mt-4 flex flex-wrap gap-3"><Link className="edu-primary" href="/university/international/compare">Compare destinations</Link><Link className="edu-secondary" href="/university/sri-lanka">Sri Lanka university admissions</Link></div></section>
    <p className="edu-muted mt-8 text-sm">These guides connect you directly to official directories and selected university examples, not local admissions calculators or a complete mirror of international course databases. Always confirm individual programme information at its official source.</p>
  </div>;
}
