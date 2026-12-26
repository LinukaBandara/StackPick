"use client";
import {useState} from "react";
import Link from "next/link";
import SaveCourse from "@/components/university/SaveCourse";
import type {MatchResult} from "@/lib/university/sri-lanka/cutoff-match";
import {parseScore} from "@/lib/university/sri-lanka/historical-comparison";
export default function CutoffExplorer({districts}:{districts:string[]}){
 const [district,setDistrict]=useState(""),[score,setScore]=useState(""),[interest,setInterest]=useState("");
 const [result,setResult]=useState<MatchResult|null>(null),[pending,setPending]=useState(false),[error,setError]=useState("");
 const valid=parseScore(score)!==null&&districts.includes(district);
 async function submit(){
  if(!valid||pending)return;
  setPending(true);setResult(null);setError("");
  try{
   const response=await fetch("/api/university/cutoff-match",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({district,score,interest}),cache:"no-store",credentials:"same-origin"});
   if(!response.ok)throw new Error("Unavailable");
   setResult(await response.json() as MatchResult);
  }catch{setError("We couldn't calculate your match. Please try again.");}
  finally{setPending(false);}
 }
 return <section className="mt-8" aria-label="University cutoff match">
  <form className="edu-card" onSubmit={e=>{e.preventDefault();void submit();}}>
   <h2 className="edu-heading">Find your options</h2>
   <p className="edu-muted mt-2">Use your official Z-score. You can check general A/L requirements separately.</p>
   <fieldset disabled={pending} className="mt-5 grid gap-4 sm:grid-cols-2">
    <label className="block text-sm font-semibold" htmlFor="cutoff-district">District<select id="cutoff-district" className="edu-input mt-2" value={district} onChange={e=>{setDistrict(e.target.value);setResult(null);}} required><option value="">Choose your district</option>{districts.map(d=><option key={d}>{d}</option>)}</select></label>
    <label className="block text-sm font-semibold" htmlFor="cutoff-score">Your Z-score<input id="cutoff-score" className="edu-input mt-2" value={score} onChange={e=>{setScore(e.target.value);setResult(null);}} inputMode="decimal" autoComplete="off" maxLength={12} aria-invalid={Boolean(score.trim())&&parseScore(score)===null} placeholder="e.g. 1.6250" required/></label>
    <label className="block text-sm font-semibold sm:col-span-2" htmlFor="cutoff-interest">Course or university interest (optional)<input id="cutoff-interest" className="edu-input mt-2" value={interest} onChange={e=>{setInterest(e.target.value);setResult(null);}} maxLength={80} autoComplete="off" placeholder="e.g. Engineering"/></label>
   </fieldset>
   <p id="cutoff-privacy" className="edu-muted mt-4 text-sm">Your district, score and optional search are sent to StackPick's server to calculate the result. This feature does not store them or send them to analytics. Do not enter your name or examination index.</p>
   <div className="mt-5 flex flex-wrap gap-3"><button className="edu-primary" disabled={!valid||pending} type="submit" aria-describedby="cutoff-privacy">{pending?"Calculating…":"Find my matches"}</button><button type="button" className="edu-secondary" disabled={pending} onClick={()=>{setDistrict("");setScore("");setInterest("");setResult(null);setError("");}}>Reset</button></div>
   {error&&<p role="alert" className="mt-4">{error}</p>}
  </form>
  <div aria-live="polite" aria-busy={pending} className="mt-6">
   {result&&<><div className="edu-panel"><h2 className="text-lg font-semibold">Your 2025/2026 cutoff match rate</h2>
    <p className="mt-4 text-5xl font-semibold tabular-nums">{result.percentage===null?"Not available":result.percentage+"%"}</p>
    {result.percentage!==null&&<progress aria-label="Published cutoff match rate" className="mt-4 w-full accent-[#b5e9d8]" value={result.percentage} max={100}/>}
    <p className="mt-4 text-[#d0e4de]">{result.matched} of {result.numeric} numerical course–institution cutoffs met in {district}{interest?" for this search":""}.</p>
    <p className="mt-2 text-sm text-[#d0e4de]">{result.nqc} NQC · {result.missing} missing · excluded from the percentage.</p>
    <p className="mt-4 font-semibold">Not your probability of admission. Subject, grade, merit and aptitude conditions still apply.</p>
   </div>
   <div className="mt-6"><h2 className="edu-heading">Matching records to explore</h2><p className="edu-muted mt-2 text-sm">Alphabetical examples, not recommendations or verified eligibility. {result.matched>12?"Showing 12 examples; narrow your search for more.":""}</p>
    {result.examples.length?<ul className="mt-4 grid gap-3 sm:grid-cols-2">{result.examples.map(c=><li className="edu-card" key={c.course+"\u0000"+c.university}><h3 className="text-lg font-semibold">{c.id?<Link className="underline" href={"/university/sri-lanka/courses/"+c.id}>{c.course}</Link>:c.course}</h3><p className="edu-muted mt-1">{c.university}</p><p className="mt-3 text-sm font-semibold">Published cutoff met</p><p className="edu-muted mt-2 text-xs">{c.allIslandMerit?"All-island merit flag · ":""}{c.aptitudeTest?"Aptitude/practical flag · ":""}Check official conditions.</p>{c.id&&<div className="mt-4"><SaveCourse id={c.id}/></div>}</li>)}</ul>:<p className="edu-card mt-4">No matching numeric records. Try another interest or check your score.</p>}
   </div></>}
  </div>
  <aside className="edu-card mt-8"><h2 className="text-xl font-semibold">Check A/L requirements</h2><p className="edu-muted mt-2">Grade and subject requirements are separate from the cutoff comparison. Check general minimums, then consult the specific programme.</p><Link className="edu-secondary mt-4" href="/university/sri-lanka#minimum-check">Check basic eligibility</Link><p className="edu-muted mt-4 text-sm">Source: <a className="underline" href="https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf">official UGC 2025/2026 list</a>; attributed <a className="underline" href="https://github.com/HiranthaSandaruwan/sri-lanka-university-cutoff-marks">transcription (CC BY 4.0)</a>. Automated cross-check only; preview is not a public release.</p></aside>
 </section>;
}
