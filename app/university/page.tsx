import Link from "next/link";
import StudentIcon from "@/components/university/StudentIcon";
import StudentHeroImage from "@/components/university/StudentHeroImage";

export const metadata={
 title:"University admissions and course discovery",description:"Find university options, check basic admission requirements and explore official international study resources.",alternates:{canonical:"/university"},openGraph:{title:"University discovery | StackPick",description:"Find a degree, understand entry conditions and plan your next step.",url:"/university"},
};
export default function UniversityHubPage(){
 return <div className="min-h-screen">
  <section className="edu-wrap edu-hero-editorial">
   <div className="edu-app-intro"><p className="edu-eyebrow">Your future starts here</p><h1 className="edu-display mt-6">A world of <span className="edu-accent">possibilities.</span></h1><p className="edu-muted mt-4 max-w-lg text-base leading-6">Find the degree that feels right for you. Explore universities in Sri Lanka and abroad, understand admission requirements and make your own shortlist.</p><div className="edu-hero-actions mt-6 flex flex-wrap gap-3"><Link href="/university/sri-lanka/find" className="edu-primary">Find my degree <span aria-hidden="true">→</span></Link><Link href="/university/international" className="edu-secondary">Study abroad</Link></div></div>
   <StudentHeroImage scene="international"/>
  </section>
  <section className="edu-wrap edu-section"><h2 className="edu-heading">Where would you like to study?</h2><div className="mt-6 grid gap-5 md:grid-cols-2">
   <Link href="/university/sri-lanka" className="edu-feature" style={{background:"#ece6fa",borderColor:"#d6c9ee"}}><span className="edu-feature-icon" aria-hidden="true"><StudentIcon name="campus"/></span><h3 className="mt-5 text-2xl font-semibold tracking-tight">Sri Lanka</h3><p className="edu-muted mt-2 leading-7">Find local degree pathways, check general A/L minimums and compare your Z-score with published figures.</p><span className="edu-feature-action">Explore Sri Lanka →</span></Link>
   <Link href="/university/international" className="edu-feature" style={{background:"#e0efe8",borderColor:"#c8dfd2"}}><span className="edu-feature-icon" aria-hidden="true"><StudentIcon name="globe"/></span><h3 className="mt-5 text-2xl font-semibold tracking-tight">International study</h3><p className="edu-muted mt-2 leading-7">Discover official information on universities, application pathways and funding in eight countries.</p><span className="edu-feature-action">Explore international guides →</span></Link>
  </div></section>
  <section className="edu-wrap edu-section"><Link href="/university/tools" className="edu-feature" style={{background:"#e8e0ff",borderColor:"#dfd6f8"}}><h2 className="edu-heading">Your student toolkit</h2><p className="edu-muted mt-3 leading-7">Calculate grades, credits, study costs and travel time. Use your own figures and plan at your own pace.</p><span className="edu-feature-action">Explore free calculators →</span></Link></section>
  <section className="edu-wrap edu-section"><h2 className="edu-heading">Make a decision at your own pace.</h2><div className="mt-5 edu-app-actions">
   <Link href="/university/sri-lanka#minimum-check" className="edu-feature"><span className="edu-feature-icon" aria-hidden="true"><StudentIcon name="check"/></span><h3 className="mt-4 text-xl font-semibold">Know your starting point</h3><p className="edu-muted mt-2 text-sm leading-6">Check the general UGC conditions for A/L students.</p><span className="edu-feature-action">Check minimums →</span></Link>
   <Link href="/university/sri-lanka/courses" className="edu-feature"><span className="edu-feature-icon" aria-hidden="true"><StudentIcon name="courses"/></span><h3 className="mt-4 text-xl font-semibold">Discover your options</h3><p className="edu-muted mt-2 text-sm leading-6">Search degree and university listings.</p><span className="edu-feature-action">Browse courses →</span></Link>
   <Link href="/university/sri-lanka/shortlist" className="edu-feature"><span className="edu-feature-icon" aria-hidden="true"><StudentIcon name="bookmark"/></span><h3 className="mt-4 text-xl font-semibold">Keep what matters</h3><p className="edu-muted mt-2 text-sm leading-6">Save courses to revisit and compare on your device.</p><span className="edu-feature-action">Open my shortlist →</span></Link>
  </div><p className="edu-muted mt-6 text-sm">StackPick is independent and does not make admissions decisions. <Link className="underline font-semibold" href="/university/methodology">Learn how information is verified.</Link></p></section>
 </div>;
}
