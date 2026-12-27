import Link from "next/link";
import {getCourseIdentities} from "@/lib/university/sri-lanka/load-course-identities";
import ResultsFinder from "./ResultsFinder";

export const metadata={title:"Sri Lanka A/L Results University Course Finder & Eligibility Guide",description:"Enter your A/L stream, subjects, grades, district and Z-score to explore Sri Lanka university courses, check general UGC minimums and compare historical cutoffs.",alternates:{canonical:"/university/sri-lanka/find"}};
export default function FindDegreePage(){
 const courses=getCourseIdentities().map(({id,courseTitle,institutionName,aptitudeTest,allIslandMerit})=>({id,courseTitle,institutionName,aptitudeTest,allIslandMerit}));
 return <div className="edu-wrap edu-section edu-finder-page">
  <div className="edu-journey-header">
  <Link href="/university/sri-lanka" className="edu-secondary">← Sri Lanka</Link>
  <h1 className="edu-display mt-6">Find your <span className="edu-accent">next degree.</span></h1>
  <p className="edu-muted mt-3 max-w-xl">Enter your A/L results to explore degree options, check your general minimums and compare historical Z-score thresholds.</p>
  </div>
  <ResultsFinder courses={courses}/>
  <section className="edu-card mt-6"><h2 className="edu-heading">How the university course finder works</h2><p className="edu-muted mt-3 leading-7">The finder uses your A/L stream, three subjects, grades, district and official Z-score to help research course options. It is not an official application or an admission probability calculator. Programme-specific entry rules must be checked with the current UGC handbook.</p><div className="mt-4 flex flex-wrap gap-3"><Link className="edu-secondary" href="/university/sri-lanka/cutoff-guide">Understand UGC Z-score cutoff marks</Link><Link className="edu-secondary" href="/university/sri-lanka/degrees-after-al">Degrees by A/L stream</Link><Link className="edu-secondary" href="/university/sri-lanka/requirements">Subject requirements</Link><Link className="edu-secondary" href="/university/sri-lanka/planner">Plan and compare degree choices</Link></div></section>
 </div>;
}
