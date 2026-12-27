import Link from "next/link";
import StudentIcon from "@/components/university/StudentIcon";
import { INTERNATIONAL_GUIDES } from "@/lib/university/international-guides";
export const metadata = {
  title: "International university application guides",
  description: "Explore official sources for undergraduate study in the UK, Australia, Canada, United States and Germany.",
  alternates:{canonical:"/university/international"},
};
export default function InternationalPage() {
  return <div className="edu-wrap edu-section">
    <Link href="/university" className="edu-secondary">← University</Link>
    <h1 className="edu-display mt-6">Study beyond <span className="edu-accent">borders.</span></h1>
    <p className="edu-muted mt-5 max-w-2xl text-lg">Five country-specific starting points with official institution directories, recognition checks, selected university examples and funding resources.</p>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {INTERNATIONAL_GUIDES.map(g=><article className="edu-feature" key={g.slug}>
        <span className="edu-feature-icon"><StudentIcon name="globe"/></span><p className="edu-eyebrow mt-4 self-start">{g.region}</p><h2 className="mt-3 text-2xl font-semibold">{g.name}</h2>
        <p className="edu-muted mb-5 mt-3 leading-7">{g.introduction}</p>
        <Link className="edu-primary mt-auto self-start" href={"/university/international/"+g.slug}>Explore {g.name}</Link>
      </article>)}
    </div>
    <p className="edu-muted mt-8 text-sm">These guides connect you directly to official directories and selected university examples, not local admissions calculators or a complete mirror of international course databases. Always confirm individual programme information at its official source.</p>
  </div>;
}
