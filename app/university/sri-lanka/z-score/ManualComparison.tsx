"use client";
import { useState } from "react";
import sources from "@/data/university/sri-lanka/historical-sources.json";
import { compareHistoricalScore } from "@/lib/university/sri-lanka/historical-comparison";
type Result = ReturnType<typeof compareHistoricalScore>;
export default function ManualComparison(){
 const [score,setScore]=useState(""),[cutoff,setCutoff]=useState(""),[result,setResult]=useState<Result|null>(null),[confirmed,setConfirmed]=useState(false);
 const [year,setYear]=useState(sources[0].year);
 const source=sources.find(s=>s.year===year)!;
 return <form className="edu-card" onSubmit={e=>{e.preventDefault();if(confirmed&&source.url)setResult(compareHistoricalScore(score,cutoff));}}>
  <h2 className="edu-heading">Compare one historical value</h2>
  <p className="edu-muted mt-3 text-sm">Use the official table and enter its value exactly. Entries stay in this form in your browser; no results are saved.</p>
  <label className="mt-5 block font-semibold" htmlFor="academic-year">Academic year
   <select id="academic-year" className="mt-2 block w-full rounded-xl border border-[#9bada8] p-3" value={year} onChange={e=>{setYear(e.target.value);setCutoff("");setConfirmed(false);setResult(null);}}>
    {sources.map(s=><option key={s.year} value={s.year}>{s.year}{!s.url?" — source unavailable":""}</option>)}
   </select>
  </label>
  <div className="mt-3 text-sm" aria-live="polite">
   {source.url?<><a className="font-semibold underline" href={source.url}>Open official {source.year} UGC table (PDF)</a><p className="edu-muted mt-2">Edition: {source.scope}. Confirm your syllabus and selection basis before comparing.</p></>:<p className="edu-muted">The detailed official table has not been located. Comparison for this year is unavailable.</p>}
  </div>
  <div className="mt-6 grid gap-5 sm:grid-cols-2">
   <label className="block font-semibold" htmlFor="student-score">Your Z-score<input autoComplete="off" id="student-score" inputMode="decimal" value={score} onChange={e=>{setScore(e.target.value);setResult(null);}} maxLength={12} className="mt-2 block w-full rounded-xl border border-[#9bada8] p-3" placeholder="e.g. 1.2500" required/></label>
   <label className="block font-semibold" htmlFor="historical-cutoff">Official historical cutoff<input autoComplete="off" id="historical-cutoff" disabled={!source.url} value={cutoff} onChange={e=>{setCutoff(e.target.value);setResult(null);}} maxLength={12} className="mt-2 block w-full rounded-xl border border-[#9bada8] p-3" placeholder="e.g. 1.1000 or NQC" required/></label>
  </div>
  <label className="mt-6 flex items-start gap-3 leading-6"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0" checked={confirmed} disabled={!source.url} onChange={e=>{setConfirmed(e.target.checked);setResult(null);}} required/>I checked the official cutoff for the correct course, university, district and admission cycle.</label>
  <div className="mt-6 flex flex-wrap gap-3"><button className="edu-primary" type="submit" disabled={!confirmed||!source.url}>Compare values</button><button className="edu-secondary" type="button" onClick={()=>{setScore("");setCutoff("");setConfirmed(false);setResult(null);}}>Clear</button></div>
  <div aria-live="polite" className="mt-5">
   {result&&<div className="rounded-xl border border-[#bdceca] bg-[#f0f7f4] p-4">
    {result.status==="invalid"?<p>Enter a signed or unsigned decimal with up to four decimal places, or NQC for the historical value.</p>:result.status==="nqc"?<p>NQC is not a numerical cutoff. A comparison cannot be made.</p>:<><p className="font-semibold">{result.status==="equal"?"Equal to":result.status==="above"?"Above":"Below"} the entered historical value</p><p className="mt-2">Difference: {result.difference?.toFixed(4)}</p></>}
    <p className="edu-muted mt-3 text-sm">This is an arithmetic comparison, not a prediction, eligibility determination or recommendation.</p>
   </div>}
  </div>
 </form>;
}
