import Link from "next/link";
import StudentIcon,{type StudentIconName} from "@/components/university/StudentIcon";
import EligibilityCheck from "./EligibilityCheck";
import StudentHeroImage from "@/components/university/StudentHeroImage";
import {cutoffPreviewEnabled} from "@/lib/university/sri-lanka/cutoff-preview";
import {normalizeCheckerLanguage} from "@/lib/university/sri-lanka/checker-language";
import {getCourseIdentityById,getCourseIdentityStats} from "@/lib/university/sri-lanka/load-course-identities";
import {sriLankaUGCInstitutions} from "@/lib/university/sri-lanka/institutions";

export const metadata={title:"Sri Lanka A/L University Admission & Course Finder",description:"Explore Sri Lankan university course listings, check general UGC minimum conditions, compare degrees and plan your application. Source-linked guidance for the 2025/2026 cycle.",alternates:{canonical:"/university/sri-lanka"},openGraph:{title:"Sri Lanka University Finder | StackPick",description:"Explore degree options and check general admission conditions.",url:"/university/sri-lanka"}};
const destinations=[
 {title:"Find a degree",text:"Discover course titles and the institutions that offer them.",href:"/university/sri-lanka/courses",action:"Browse courses",icon:"courses"},
 {title:"Degree pathway planner",text:"Compare programme details and track admission research in English, Sinhala or Tamil preview.",href:"/university/sri-lanka/planner",action:"Plan degree choices",icon:"guide"},
 {title:"Degrees after A/L",text:"Explore the six A/L streams and how to check individual programme requirements.",href:"/university/sri-lanka/degrees-after-al",action:"Explore streams",icon:"guide"},
 {title:"Explore universities",text:"Get to know campuses and find their official websites.",href:"/university/sri-lanka/universities",action:"Browse universities",icon:"campus"},
 {title:"Compare & shortlist",text:"Keep your favourite courses together, then compare your options.",href:"/university/sri-lanka/shortlist",action:"Open my shortlist",icon:"bookmark"},
 {title:"UGC Z-score cutoff marks",text:"Find official 2025/2026 tables and learn how to compare your score.",href:"/university/sri-lanka/cutoff-guide",action:"View cutoff guide",icon:"match"},
 {title:"Application guide",text:"Understand the process and find official admission notices.",href:"/university/sri-lanka/guide",action:"Read guide",icon:"guide"},
 {title:"Language guidance",text:"Start in English, Sinhala or Tamil.",href:"/university/sri-lanka/languages",action:"Choose language",icon:"language"},
] as const;

export default async function SriLankaUniversityPage({searchParams}:{searchParams?:Promise<{course?:string;lang?:string}>}){
 const params=searchParams?await searchParams:{};
 const identity=typeof params.course==="string"?getCourseIdentityById(params.course):undefined;
 const courseContext=identity?{id:identity.id,courseTitle:identity.courseTitle,institutionName:identity.institutionName}:null;
 const stats=getCourseIdentityStats();
 const preview=cutoffPreviewEnabled(process.env);
 return <div className="min-h-screen">
  <div className="edu-wrap edu-student-dashboard">
   <section className="edu-app-intro"><p className="edu-eyebrow">Sri Lanka · {stats.admissionAcademicYear} admissions</p><h1 className="edu-display mt-6">Your results.<br/>Your <span className="edu-accent">next chapter.</span></h1><p className="edu-muted mt-4 max-w-lg text-base leading-6">Explore Sri Lankan university courses after A/L, check general UGC requirements and understand published Z-score cutoff marks.</p>
    <div className="edu-hero-actions mt-5 flex flex-wrap gap-2"><Link className="edu-primary" href="/university/sri-lanka/find">Enter my A/L results <span aria-hidden="true">→</span></Link><Link href="/university/sri-lanka#minimum-check" className="edu-secondary">Check basic eligibility</Link>{preview&&<Link className="edu-secondary" href="/university/sri-lanka/cutoffs">Find my university matches (review preview)</Link>}</div>
    <p className="edu-muted mt-3 text-sm">No account needed. Your shortlist stays on this device.</p>
   </section>
   <StudentHeroImage/>
  <div className="edu-dashboard-stats"><div className="edu-strip"><div><strong>{stats.total}</strong><span>Course–institution listings</span></div><div><strong>{sriLankaUGCInstitutions.length}</strong><span>Institution identities</span></div><div><strong>25</strong><span>Districts in the source</span></div></div></div>
  <section className="edu-dashboard-links"><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="edu-heading">Find your starting point.</h2><p className="edu-muted mt-2">Choose what you need today.</p></div><Link className="text-sm font-semibold underline" href="/university/sri-lanka/sources">Official sources</Link></div>
   <div className="mt-5 edu-app-actions">{destinations.map(d=><Link className="edu-feature" key={d.href} href={d.href}><span className="edu-feature-icon" aria-hidden="true"><StudentIcon name={d.icon as StudentIconName}/></span><h3 className="mt-5 text-xl font-semibold tracking-tight">{d.title}</h3><p className="edu-muted mt-2 text-sm leading-6">{d.text}</p><span className="edu-feature-action">{d.action} <StudentIcon name="arrow"/></span></Link>)}</div>
  </section>
  </div>
  <section className="edu-wrap edu-section"><div className="edu-check-band grid items-start gap-6 lg:grid-cols-[1.2fr_.8fr]">
   <EligibilityCheck courseContext={courseContext} initialLanguage={normalizeCheckerLanguage(params.lang)}/>
   <aside className="p-3 sm:p-5"><h2 className="edu-heading">Know what your results mean.</h2><p className="edu-muted mt-4 leading-7">Admission depends on more than your Z-score. Here’s what to check before applying.</p><ol className="mt-6 grid gap-5 text-sm"><li><strong>General minimums</strong><p className="edu-muted mt-1">General UGC conditions for the specified cycle.</p></li><li><strong>Course requirements</strong><p className="edu-muted mt-1">Specific subjects, aptitude and additional conditions. Verified programme rules are still pending.</p></li><li><strong>Published cutoff comparison</strong><p className="edu-muted mt-1">Compare the relevant 2025/2026 published value, not a guarantee of future admission.</p></li></ol><a className="edu-secondary mt-6" href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf">Official UGC handbook</a></aside>
  </div></section>
  <section className="edu-wrap edu-section"><div className="edu-card"><h2 className="text-xl font-semibold">Use official information before you apply.</h2><p className="edu-muted mt-2 text-sm leading-6">Directory identities are provisional. Course-specific requirements are not fully verified. {preview?"The 2025/2026 cutoff preview is automatically cross-checked against its linked source.":"The bulk cutoff explorer awaits publication approval."} Published cutoffs are not admission guarantees.</p><Link href="/university/methodology" className="inline-block font-semibold underline mt-4 text-sm">How we verify information</Link></div></section>
 </div>;
}
