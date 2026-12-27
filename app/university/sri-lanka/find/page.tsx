import Link from "next/link";
import {getCourseIdentities} from "@/lib/university/sri-lanka/load-course-identities";
import ResultsFinder from "./ResultsFinder";

export const metadata={title:"A/L results degree finder | Sri Lanka",description:"Enter your A/L stream, subjects, grades, district and Z-score to explore degree options and compare official historical thresholds.",alternates:{canonical:"/university/sri-lanka/find"}};
export default function FindDegreePage(){
 const courses=getCourseIdentities().map(({id,courseTitle,institutionName,aptitudeTest,allIslandMerit})=>({id,courseTitle,institutionName,aptitudeTest,allIslandMerit}));
 return <div className="edu-wrap edu-section edu-finder-page">
  <div className="edu-journey-header">
  <Link href="/university/sri-lanka" className="edu-secondary">← Sri Lanka</Link>
  <h1 className="edu-display mt-6">Find your <span className="edu-accent">next degree.</span></h1>
  <p className="edu-muted mt-3 max-w-xl">Enter your A/L results to explore degree options, check your general minimums and compare historical Z-score thresholds.</p>
  </div>
  <ResultsFinder courses={courses}/>
  <div className="edu-journey-header mt-6"><Link className="edu-secondary" href="/university/sri-lanka/cutoff-guide">Understand UGC Z-score cutoff marks</Link></div>
 </div>;
}
