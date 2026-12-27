"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import LocalGradeCheck,{emptyGradeProfile} from "./LocalGradeCheck";
import SaveCourse from "@/components/university/SaveCourse";
import StudentIcon,{type StudentIconName} from "@/components/university/StudentIcon";
import type {MatchResult,MatchInput} from "@/lib/university/sri-lanka/cutoff-match";
import {parseScore} from "@/lib/university/sri-lanka/historical-comparison";
import {matchText,matchDistrict,type MatchCopyKey} from "@/lib/university/sri-lanka/match-language";
import {LOCALIZED_RESULTS,type CheckerLanguage} from "@/lib/university/sri-lanka/checker-language";
import {gradeCheck} from "@/lib/university/sri-lanka/grade-check";

const streams=[{name:"Biological Science",icon:"check"},{name:"Physical Science",icon:"match"},{name:"Commerce",icon:"guide"},{name:"Arts",icon:"language"},{name:"Engineering Technology",icon:"campus"},{name:"Biosystems Technology",icon:"courses"},{name:"Other / not sure",icon:"menu"}] as const;
const steps=["Stream","Subjects","District","Z-score"] as const;
const descriptions=["Which A/L stream did you study?","Add your subjects and grades","Which district are you applying from?","Enter your Z-score"] as const;
type ResultTab="met"|"below"|"unknown";
type Scenario={input:MatchInput;result:MatchResult};

export default function CutoffExplorer({districts,language}:{districts:string[];language:CheckerLanguage}){
 const t=(key:MatchCopyKey,values?:Record<string,string|number>)=>matchText(language,key,values);
 const [step,setStep]=useState(0),[stream,setStream]=useState(""),[profile,setProfile]=useState(emptyGradeProfile);
 const [district,setDistrict]=useState(""),[score,setScore]=useState(""),[interest,setInterest]=useState("");
 const [original,setOriginal]=useState<Scenario|null>(null),[scenario,setScenario]=useState<Scenario|null>(null),[pending,setPending]=useState(false),[error,setError]=useState("");
 const [showResults,setShowResults]=useState(false),[adjusted,setAdjusted]=useState(""),[search,setSearch]=useState(""),[tab,setTab]=useState<ResultTab>("met");
 const heading=useRef<HTMLHeadingElement>(null),resultHeading=useRef<HTMLHeadingElement>(null),initial=useRef(true);
 useEffect(()=>{if(initial.current){initial.current=false;return;}if(!showResults)heading.current?.focus();},[step,showResults]);
 useEffect(()=>{if(showResults&&original)resultHeading.current?.focus();},[showResults,original]);
 const valid=parseScore(score)!==null&&districts.includes(district);
 const active=scenario??original;
 const originalScaled=original?parseScore(original.input.score)??0:0;
 const adjustedScaled=parseScore(adjusted)??originalScaled;
 const quickMin=Math.max(-5000,-999999-originalScaled),quickMax=Math.min(5000,999999-originalScaled);
 const quickOffset=Math.max(quickMin,Math.min(quickMax,adjustedScaled-originalScaled));
 const minimumResult=gradeCheck(profile.grades,profile.approved,profile.attempts,profile.paper,profile.previous);
 const minimum=minimumResult&&(language==="en"?minimumResult:LOCALIZED_RESULTS[language][minimumResult.id]);
 async function calculate(input:MatchInput,mode:"original"|"scenario"){
  if(pending||parseScore(input.score)===null||!districts.includes(input.district))return;
  setPending(true);setError("");
  try{
   const response=await fetch("/api/university/cutoff-match",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(input),cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(12000)});
   if(!response.ok)throw new Error("Unavailable");
   const answer={input,result:await response.json() as MatchResult};
   if(mode==="original"){setOriginal(answer);setScenario(null);setAdjusted(input.score);setSearch(input.interest);setShowResults(true);}
   else setScenario(answer);
   setTab("met");
  }catch{setError("error");}
  finally{setPending(false);}
 }
 function reset(){
  setStep(0);setStream("");setProfile(emptyGradeProfile());setDistrict("");setScore("");setInterest("");setOriginal(null);setScenario(null);setShowResults(false);setError("");setAdjusted("");setSearch("");setTab("met");
 }
 function edit(){setStep(0);setShowResults(false);setError("");}
 const allowNext=step===2?districts.includes(district):step===3?valid:true;
 function advance(){if(!allowNext||pending)return;if(step<3){setStep(step+1);setError("");}else void calculate({district,score,interest},"original");}
 return <section className="edu-journey mt-6" aria-label={t("University cutoff match")}>
  {!showResults&&<form className="edu-card edu-wizard" onSubmit={e=>{e.preventDefault();advance();}}>
    <div className="edu-wizard-progress"><div className="flex items-center justify-between gap-4"><p className="text-sm font-semibold">{t("Step {step} of {total}",{step:step+1,total:steps.length})}</p><span className="edu-muted text-sm">{t(steps[step])}</span></div><progress max={steps.length} value={step+1} aria-label={t("Questionnaire progress")}/><ol className="edu-step-labels">{steps.map((label,i)=><li key={label} aria-current={i===step?"step":undefined} className={i<=step?"edu-step-active":""}>{t(label)}</li>)}</ol></div>
    <h2 ref={heading} tabIndex={-1} className="edu-heading mt-6">{t(descriptions[step])}</h2>
    {step===0&&<><p className="edu-muted mt-2 text-sm">{t("Choose the stream for your personal summary, or skip if you prefer. We do not infer course eligibility from it.")}</p><div className="edu-stream-grid mt-5" role="group" aria-label={t("A/L stream")}>{streams.map(s=><button key={s.name} type="button" className="edu-stream-choice" aria-pressed={stream===s.name} onClick={()=>setStream(s.name)}><span className="edu-feature-icon"><StudentIcon name={s.icon as StudentIconName}/></span><span>{t(s.name)}</span><span className="edu-choice-indicator" aria-hidden="true">{stream===s.name?"✓":""}</span></button>)}</div></>}
    {step===1&&<div className="mt-3"><LocalGradeCheck profile={profile} onChange={setProfile} language={language}/></div>}
    {step===2&&<><p className="edu-muted mt-2 text-sm">{t("Select the district used for your official university application.")}</p><label className="block mt-5 text-sm font-semibold" htmlFor="cutoff-district">{t("District")}<select id="cutoff-district" className="edu-input mt-2" value={district} onChange={e=>setDistrict(e.target.value)} required><option value="">{t("Choose your district")}</option>{districts.map(d=><option key={d} value={d}>{matchDistrict(language,d)}</option>)}</select></label><Link className="edu-muted underline text-sm mt-4 inline-block" href="/university/sri-lanka/guide">{t("Not sure? Read the application guide.")}</Link></>}
    {step===3&&<><p className="edu-muted mt-2 text-sm">{t("Use your official score or try a hypothetical value. The result compares against 2025/2026 published cutoffs.")}</p><label className="block mt-5 text-sm font-semibold" htmlFor="cutoff-score">{t("Your Z-score")}<input id="cutoff-score" className="edu-input edu-score-input mt-2" value={score} onChange={e=>setScore(e.target.value)} inputMode="decimal" autoComplete="off" maxLength={12} aria-invalid={Boolean(score.trim())&&parseScore(score)===null} placeholder={t("e.g. 1.6250")} required/></label>{score.trim()&&parseScore(score)===null&&<p className="mt-2 text-sm" role="alert">{t("Use a number with up to four decimal places.")}</p>}<label className="block mt-5 text-sm font-semibold" htmlFor="cutoff-interest">{t("Course or university interest (optional)")}<input id="cutoff-interest" className="edu-input mt-2" value={interest} onChange={e=>setInterest(e.target.value)} maxLength={80} autoComplete="off" placeholder={t("e.g. Engineering")}/></label>{language!=="en"&&<p className="edu-muted mt-2 text-xs">{t("Official course and university names remain in English. Search using those names.")}</p>}<p id="cutoff-privacy" className="edu-muted mt-4 text-sm">{t("Only the district, score and optional search are sent to calculate this historical comparison. We do not store them intentionally; hosting infrastructure may process request metadata. Do not enter personal identifiers.")}</p></>}
    {error&&<p role="alert" className="edu-error mt-4">{t("We couldn't calculate your match. Please try again.")}</p>}
    <div className="edu-wizard-actions mt-5"><button type="button" className="edu-secondary" disabled={pending} onClick={()=>step>0?setStep(step-1):reset()}>{t(step===0?"Reset":"Back")}</button><button className="edu-primary" disabled={!allowNext||pending} type="submit" aria-describedby={step===3?"cutoff-privacy":undefined}>{t(pending?"Calculating…":step===3?"Find my matches":"Continue")}<StudentIcon name="arrow"/></button></div>
    {(step===0||step===1)&&<button type="button" className="edu-skip mt-3" onClick={()=>setStep(step+1)}>{t("Skip this step")}</button>}
  </form>}
  {showResults&&active&&original&&<div className="edu-results" aria-busy={pending}>
    <div className="edu-result-card">
     <div className="flex items-center justify-between gap-3"><p className="text-sm font-semibold text-[#e6dfff]">{t("Your student profile")}</p><button className="edu-result-edit" type="button" disabled={pending} onClick={edit}>{t("Edit profile")}</button></div>
     <p className="edu-result-stat mt-3 tabular-nums">{Number(original.input.score).toFixed(4)}</p><p className="mt-2 text-sm text-[#e6dfff]">{matchDistrict(language,original.input.district)}{stream?" · "+t(stream as MatchCopyKey):""} </p>
     {profile.grades.some(Boolean)&&<ul className="edu-profile-grades mt-4">{profile.grades.map((g,i)=>g?<li key={i}>{profile.subjects[i]||t("Subject {n}",{n:i+1})} <strong>{g}</strong></li>:null)}</ul>}
     <h2 ref={resultHeading} tabIndex={-1} className="text-lg font-semibold mt-6 scroll-mt-24">{t("Your 2025/2026 cutoff match rate")}</h2>
     {scenario&&<p className="text-sm mt-2 text-[#e6dfff]">{t("Scenario: {score}",{score:Number(active.input.score).toFixed(4)})}{active.input.interest?" · "+active.input.interest:""}</p>}
     <div className="edu-result-metric mt-4" aria-live="polite"><p className="edu-result-stat tabular-nums">{active.result.percentage===null?"—":active.result.percentage+"%"}</p><div className="edu-result-metric-copy"><strong>{t("Historical cutoffs met")}</strong><p>{t("{matched} of {numeric} numeric records",{matched:active.result.matched,numeric:active.result.numeric})}</p></div></div>
     {active.result.percentage!==null&&<progress aria-label={t("Published cutoff match rate")} value={active.result.percentage} max={100} className="edu-match-progress mt-4"/>}
     <p className="mt-4 text-sm text-[#e6dfff]">{t("Not your probability of admission. Subject, grade, merit and aptitude conditions still apply.")}</p>
    </div>
    <div className="edu-result-counts mt-3" role="group" aria-label={t("Filter results")}>
     {([{id:"met",label:"Cutoff met",n:active.result.matched},{id:"below",label:"Below cutoff",n:active.result.numeric-active.result.matched},{id:"unknown",label:"No numeric value",n:active.result.nqc+active.result.missing}] as const).map(x=><button type="button" key={x.id} aria-pressed={tab===x.id} onClick={()=>setTab(x.id)} className={"edu-count edu-count-"+x.id}><strong>{x.n}</strong><span>{t(x.label)}</span></button>)}
    </div>
    {minimum&&<div className="edu-minimum-feedback mt-4"><strong>{minimum.title}</strong><p className="edu-muted mt-2 text-sm">{minimum.body}</p></div>}
    <details className="edu-card edu-scenario mt-4"><summary className="font-semibold">{t("Try a different Z-score or course search")}</summary><p className="edu-muted mt-2 text-sm">{t("Explore a hypothetical result. Your original profile stays unchanged. Each calculation sends only the district, score and search.")}</p><form onSubmit={e=>{e.preventDefault();void calculate({district:original.input.district,score:adjusted,interest:search},"scenario");}} className="mt-4 grid gap-3"><label className="text-sm font-semibold" htmlFor="scenario-score">{t("Scenario Z-score")}<input className="edu-input mt-2" id="scenario-score" value={adjusted} maxLength={12} inputMode="decimal" autoComplete="off" aria-invalid={Boolean(adjusted.trim())&&parseScore(adjusted)===null} onChange={e=>setAdjusted(e.target.value)}/></label><div className="edu-quick-adjust"><label htmlFor="scenario-adjust" className="text-sm font-semibold">{t("Quick score adjustment")}</label><input id="scenario-adjust" type="range" min={quickMin} max={quickMax} step={1} value={quickOffset} aria-valuetext={((originalScaled+quickOffset)/10000).toFixed(4)+" "+t("Z-score")} onChange={e=>setAdjusted(((originalScaled+Number(e.target.value))/10000).toFixed(4))}/><div className="flex justify-between edu-muted text-xs"><span>{((originalScaled+quickMin)/10000).toFixed(4)}</span><span>{((originalScaled+quickMax)/10000).toFixed(4)}</span></div><p className="edu-muted mt-2 text-xs">{t("Adjust the draft, then compare to see the result.")}</p></div><label className="text-sm font-semibold" htmlFor="scenario-search">{t("Search course or university")}<input className="edu-input mt-2" id="scenario-search" value={search} maxLength={80} autoComplete="off" placeholder={t("e.g. Computing")} onChange={e=>setSearch(e.target.value)}/></label><div className="flex flex-wrap gap-2"><button className="edu-primary" type="submit" disabled={pending||parseScore(adjusted)===null}>{t(pending?"Calculating…":"Compare scenario")}</button><button type="button" className="edu-secondary" disabled={pending} onClick={()=>{setScenario(null);setAdjusted(original.input.score);setSearch(original.input.interest);setTab("met");setError("");}}>{t("Restore original")}</button></div></form></details>
    {error&&<p role="alert" className="edu-error mt-4">{t("We couldn't calculate your match. Please try again.")}</p>}
    <section className="mt-6" aria-labelledby="edu-results-heading"><div className="flex flex-wrap items-center justify-between gap-2"><h2 id="edu-results-heading" className="edu-heading">{t(tab==="met"?"Matching records to explore":tab==="below"?"Below published cutoff":"No numerical comparison")}</h2><Link href="/university/sri-lanka/shortlist" className="font-semibold underline text-sm">{t("My shortlist")}</Link></div><p className="edu-muted mt-2 text-sm">{t("Alphabetical examples, up to 12 per group. Not recommendations or verified eligibility. Use the scenario search to narrow your results.")}</p>
      {(()=>{const cards=tab==="met"?active.result.examples:tab==="below"?active.result.belowExamples:active.result.unavailableExamples;return cards.length?<ul className="mt-4 grid gap-3 sm:grid-cols-2">{cards.map(c=><li className="edu-card edu-result-list-card" key={c.course+"\u0000"+c.university}><span className="edu-course-icon"><StudentIcon name="courses"/></span><h3 className="text-lg font-semibold">{c.id?<Link className="underline" href={"/university/sri-lanka/courses/"+c.id}><span lang="en">{c.course}</span></Link>:<span lang="en">{c.course}</span>}</h3><p className="edu-muted mt-1" lang="en">{c.university}</p><p className={"edu-result-badge mt-3 edu-status-"+tab}>{t(tab==="met"?"Published cutoff met":tab==="below"?"Below published cutoff":"No numeric cutoff available")}</p><p className="edu-muted mt-2 text-xs">{c.allIslandMerit?t("All-island merit flag")+" · ":""}{c.aptitudeTest?t("Aptitude/practical flag")+" · ":""}{t("Check official conditions.")}</p>{c.id&&<div className="mt-4"><SaveCourse id={c.id} labels={{save:t("Save to shortlist"),remove:t("Remove from shortlist")}}/></div>}</li>)}</ul>:<p className="edu-card mt-4">{t("No records in this group. Try another course search or score.")}</p>})()}
    </section>
    <div className="mt-5 flex flex-wrap gap-2"><button type="button" className="edu-secondary" disabled={pending} onClick={reset}>{t("Reset")}</button><Link className="edu-primary" href="/university/sri-lanka/shortlist">{t("Open my shortlist")}</Link></div>
  </div>}
  <aside className="edu-source-details mt-6"><details><summary>{t("Check official requirements and source")}</summary><p className="edu-muted mt-3 text-sm">{t("The cutoff comparison and general grade check do not establish programme eligibility. Check specific requirements before applying. Source:")}{" "}<a className="underline" href="https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf">{t("official UGC 2025/2026 list")}</a>; <a className="underline" href="https://github.com/HiranthaSandaruwan/sri-lanka-university-cutoff-marks">{t("attributed transcription (CC BY 4.0)")}</a>. {t("Automated cross-check only; preview is not a public release.")}</p><Link className="edu-secondary mt-4" href="/university/sri-lanka/courses">{t("Explore course requirements")}</Link></details></aside>
 </section>;
}
