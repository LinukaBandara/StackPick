"use client";
import {useState} from "react";
import Link from "next/link";
import SaveCourse from "./SaveCourse";
import {CHECKS,MAX_COMPARE,PLANNER_COPY,filterPlannerCourses,toggleComparison,toggleResearchCheck,type Check,type PlannerCourse,type PlannerLanguage} from "@/lib/university/sri-lanka/pathway-planner";
export default function PathwayPlanner({courses,initialLanguage="en"}:{courses:PlannerCourse[];initialLanguage?:PlannerLanguage}){
 const [language,setLanguage]=useState<PlannerLanguage>(initialLanguage),[query,setQuery]=useState(""),[institution,setInstitution]=useState(""),[evidenceOnly,setEvidenceOnly]=useState(false),[selected,setSelected]=useState<string[]>([]),[limit,setLimit]=useState(12),[checks,setChecks]=useState<Record<string,Check[]>>({});
 const c=PLANNER_COPY[language];
 const matches=filterPlannerCourses(courses,query,institution,evidenceOnly),comparison=selected.map(id=>courses.find(p=>p.id===id)).filter((p):p is PlannerCourse=>Boolean(p));
 const institutions=[...new Set(courses.map(p=>p.institutionName))].sort();
 const changeQuery=(value:string)=>{setQuery(value);setLimit(12)};
 const toggle=(id:string)=>setSelected(prev=>toggleComparison(prev,id,courses));
 const toggleCheck=(id:string,key:Check)=>setChecks(prev=>({...prev,[id]:toggleResearchCheck(prev[id]||[],key)}));
 return <div lang={language}>
  <div className="edu-card flex flex-wrap items-center justify-between gap-3"><label htmlFor="planner-language" className="text-sm font-semibold">{c.language}</label><select id="planner-language" className="edu-input max-w-52" value={language} onChange={e=>setLanguage(e.target.value as PlannerLanguage)}><option value="en" lang="en">English</option><option value="si" lang="si">සිංහල</option><option value="ta" lang="ta">தமிழ்</option></select></div>
  <header className="edu-app-intro mt-5"><h1 className="edu-display">{c.title}</h1><p className="edu-muted mt-4 max-w-3xl leading-7">{c.intro}</p><p className="edu-muted mt-3 text-sm">{c.preview}</p><div className="mt-5 flex flex-wrap gap-3"><Link className="edu-primary" href="/university/sri-lanka/find">{c.finder}</Link><Link className="edu-secondary" href="/university/sri-lanka/shortlist">{c.shortlist}</Link><Link className="edu-secondary" href="/university/sri-lanka/cutoff-guide">{c.guide}</Link></div></header>
  <section className="edu-card mt-6 grid gap-4 sm:grid-cols-2">
   <label className="text-sm font-semibold">{c.search}<input className="edu-input mt-2" value={query} maxLength={120} onChange={e=>changeQuery(e.target.value)} /></label>
   <label className="text-sm font-semibold">{c.institution}<select className="edu-input mt-2" value={institution} onChange={e=>{setInstitution(e.target.value);setLimit(12)}}><option value="">{c.all}</option>{institutions.map(i=><option lang="en" key={i}>{i}</option>)}</select></label>
   <label className="flex items-start gap-3 text-sm font-semibold"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#5942b7]" checked={evidenceOnly} onChange={e=>{setEvidenceOnly(e.target.checked);setLimit(12)}}/>{c.evidenceOnly}</label>
   <button type="button" className="edu-secondary justify-self-start" onClick={()=>{setQuery("");setInstitution("");setEvidenceOnly(false);setLimit(12)}}>{c.clear}</button>
  </section>
  <section className="mt-6" aria-labelledby="selected-heading"><h2 id="selected-heading" className="edu-heading">{c.selected}</h2><p className="edu-muted mt-2 text-sm" role="status">{selected.length}/{MAX_COMPARE} · {c.limit}</p>
   {comparison.length===0?<p className="edu-card mt-4">{c.empty}</p>:<div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{comparison.map(p=><article className="edu-card" key={p.id}>
    <h3 className="text-xl font-semibold" lang="en">{p.courseTitle}</h3><p className="edu-muted mt-2 text-sm" lang="en">{p.institutionName}</p>
    <dl className="mt-4 grid gap-3 text-sm">{([[c.qualification,p.evidence?.qualification],[c.duration,p.evidence?.duration],[c.faculty,p.evidence?.faculty]] as const).map(([label,value])=><div key={label}><dt className="font-semibold">{label}</dt><dd className="mt-1" lang={value?"en":language}>{value||c.unknown}</dd></div>)}</dl>
    <p className="mt-4 rounded-xl bg-[#f0edf9] p-3 text-sm">{p.evidence?.review==="verified"?c.verified:p.evidence?.review==="partial"?c.partial:c.provisional}</p>
    {p.aptitudeTest&&<p className="mt-3 text-sm">{c.aptitude}</p>}
    {p.evidence?.url&&<a className="mt-3 block font-semibold underline" href={p.evidence.url}>{c.official}</a>}
    <Link className="mt-3 block font-semibold underline" href={"/university/sri-lanka/courses/"+p.id}>{c.profile}</Link>
    <fieldset className="mt-5 border-t border-[#d7d0e5] pt-3"><legend className="font-semibold">{c.checklist}</legend><p className="edu-muted my-2 text-sm">{(checks[p.id]||[]).length}/{CHECKS.length} {c.progress}</p>{CHECKS.map(key=><label key={key} className="my-3 flex items-start gap-2 text-sm leading-6"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#5942b7]" checked={(checks[p.id]||[]).includes(key)} onChange={()=>toggleCheck(p.id,key)}/>{c[key]}</label>)}</fieldset>
    <div className="mt-4 flex flex-wrap gap-2"><button className="edu-secondary" type="button" onClick={()=>toggle(p.id)}>{c.remove}<span className="sr-only" lang="en"> {p.courseTitle}</span></button><SaveCourse id={p.id} labels={{save:c.save,remove:c.unsave}}/></div>
   </article>)}</div>}
   <p className="edu-muted mt-4 text-sm leading-6">{c.personal}</p>
  </section>
  <section className="mt-8"><h2 className="edu-heading">{c.results}</h2><p className="edu-muted mt-2 text-sm" role="status">{matches.length}</p>
   {matches.length===0?<p className="edu-card mt-4">{c.noMatches}</p>:<div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{matches.slice(0,limit).map(p=><article className="edu-card" key={p.id}><h3 className="font-semibold" lang="en">{p.courseTitle}</h3><p className="edu-muted mt-2 text-sm" lang="en">{p.institutionName}</p><p className="mt-3 text-sm">{p.evidence?.review==="verified"?c.verified:p.evidence?.review==="partial"?c.partial:c.provisional}</p><button className="edu-secondary mt-4" type="button" disabled={selected.length>=MAX_COMPARE&&!selected.includes(p.id)} aria-pressed={selected.includes(p.id)} onClick={()=>toggle(p.id)}>{selected.includes(p.id)?c.remove:c.compare}<span className="sr-only" lang="en"> {p.courseTitle} {p.institutionName}</span></button></article>)}</div>}
   {matches.length>limit&&<button className="edu-secondary mt-4" type="button" onClick={()=>setLimit(prev=>prev+12)}>{c.more}</button>}
  </section>
  <p className="edu-muted mt-6 text-sm leading-6">{c.note}</p>
 </div>;
}
