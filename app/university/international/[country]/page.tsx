import Link from "next/link";
import { notFound } from "next/navigation";
import { INTERNATIONAL_GUIDES, getInternationalGuide, GUIDE_REVIEW_DATE } from "@/lib/university/international-guides";
import { DIRECTORY_AUTHORITIES } from "@/lib/university/international-institutions";
import InstitutionDirectory from "./InstitutionDirectory";
type Props = { params: Promise<{country:string}> };
export const dynamicParams = false;
export function generateStaticParams(){return INTERNATIONAL_GUIDES.map(g=>({country:g.slug}));}
export async function generateMetadata({params}:Props){
  const g=getInternationalGuide((await params).country);
  if(!g)return {};
  return {title:`Undergraduate study in ${g.name} | University guide`,description:g.introduction,alternates:{canonical:`/university/international/${g.slug}`}};
}
export default async function CountryGuide({params}:Props){
  const g=getInternationalGuide((await params).country); if(!g)notFound();
  return <div className="edu-wrap edu-section">
    <Link className="edu-secondary" href="/university/international">← All international guides</Link>
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.3fr_0.7fr]"><header>
      <p className="edu-kicker">{g.region} · Undergraduate study</p><h1 className="edu-display mt-4">Study in {g.name}</h1>
      <p className="edu-muted mt-5 max-w-xl text-lg leading-8">{g.introduction}</p>
      <p className="edu-muted mt-4 text-sm">Official sources checked {g.reviewedAt??GUIDE_REVIEW_DATE}. Individual course requirements may change.</p>
      <a className="edu-primary mt-6" href={g.search.url}>{g.search.label}</a>
    </header><aside className="edu-panel"><h2 className="text-xl font-semibold">Know before applying</h2><p className="mt-4 text-[#d0e4de] leading-7">Confirm the qualification requirements, provider, intake, total cost and funding conditions directly. StackPick does not calculate admission chances for {g.name}.</p></aside></div>
    <section className="mt-12"><h2 className="edu-heading">Your application research plan</h2>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">{g.steps.map((s,i)=><li className="edu-card" key={s.title}><p className="edu-kicker">Step {i+1}</p><h3 className="mt-3 text-xl font-semibold">{s.title}</h3><p className="edu-muted mt-3 leading-7">{s.text}</p><a className="mt-4 inline-flex font-semibold underline underline-offset-4" href={s.source.url}>{s.source.label}</a></li>)}</ol>
    </section>
    <InstitutionDirectory country={g.slug} authority={DIRECTORY_AUTHORITIES[g.slug]}/>
    <section className="edu-card mt-8"><h2 className="edu-heading">Funding and scholarships</h2><p className="edu-muted mt-3">Explore the official directory or guidance. Each award has its own eligibility, study level and deadline; this link is not a claim that a particular scholarship is currently open or suitable for you.</p><a className="edu-secondary mt-5" href={g.funding.url}>{g.funding.label}</a></section>
    <Link className="edu-secondary mt-7" href="/university/methodology">Our evidence standards</Link>
  </div>;
}
