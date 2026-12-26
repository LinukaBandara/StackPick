"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import SaveCourse from "@/components/university/SaveCourse";
import {compareCutoff,cutoffState,filterCutoffs,type CutoffRecord,type CutoffFilter} from "@/lib/university/sri-lanka/cutoff-preview";
import {parseScore} from "@/lib/university/sri-lanka/historical-comparison";
const PDF="https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf";
const initial:CutoffFilter={query:"",district:"Colombo",institution:"all",state:"all",sort:"name",score:""};
const PAGE_SIZE=20;
export default function CutoffExplorer({records,districts}:{records:CutoffRecord[];districts:string[]}){
 const [f,setF]=useState(initial),[page,setPage]=useState(1);
 const institutions=useMemo(()=>[...new Set(records.map(c=>c.university))].sort(),[records]);
 const filtered=useMemo(()=>filterCutoffs(records,f),[records,f]);
 const maxPage=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE));
 const active=Math.min(page,maxPage);
 const valid=parseScore(f.score)!==null;
 function update<K extends keyof CutoffFilter>(k:K,v:CutoffFilter[K]){
  setF(old=>({...old,[k]:v,...(k==="score"&&parseScore(String(v))===null&&old.state==="at-or-above"?{state:"all" as const}:{})}));setPage(1);
 }
 return <section className="mt-8" aria-label="Historical cutoff finder">
  <div className="edu-card">
   <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <label className="block text-sm font-semibold">Course or university<input id="cutoff-search" className="edu-input mt-2" type="search" value={f.query} onChange={e=>update("query",e.target.value)} placeholder="Search course or institution" autoComplete="off"/></label>
    <label className="block text-sm font-semibold">District<select id="cutoff-district" className="edu-input mt-2" value={f.district} onChange={e=>update("district",e.target.value)}>{districts.map(d=><option key={d}>{d}</option>)}</select></label>
    <label className="block text-sm font-semibold">Institution<select id="cutoff-institution" className="edu-input mt-2" value={f.institution} onChange={e=>update("institution",e.target.value)}><option value="all">All institutions</option>{institutions.map(d=><option key={d}>{d}</option>)}</select></label>
    <label className="block text-sm font-semibold">Your Z-score (optional)<input id="cutoff-score" className="edu-input mt-2" value={f.score} onChange={e=>update("score",e.target.value)} inputMode="decimal" autoComplete="off" maxLength={12} aria-invalid={Boolean(f.score.trim())&&!valid} aria-describedby="cutoff-score-help"/><span id="cutoff-score-help" className="edu-muted mt-1 block text-xs">{f.score.trim()&&!valid?"Enter a decimal with up to four decimal places.":"Comparison is arithmetic only; your score is not saved."}</span></label>
    <label className="block text-sm font-semibold">Value filter<select id="cutoff-state" className="edu-input mt-2" value={f.state} onChange={e=>update("state",e.target.value as CutoffFilter["state"])}><option value="all">All records</option><option value="numeric">Numeric cut-offs</option><option value="nqc">NQC only</option><option value="at-or-above" disabled={!valid}>At or above historical figure</option></select></label>
    <label className="block text-sm font-semibold">Sort<select id="cutoff-sort" className="edu-input mt-2" value={f.sort} onChange={e=>update("sort",e.target.value as CutoffFilter["sort"])}><option value="name">Course name</option><option value="low">Cut-off: low to high</option><option value="high">Cut-off: high to low</option></select></label>
   </div>
   <button type="button" className="edu-secondary mt-5" onClick={()=>{setF(initial);setPage(1);}}>Reset filters</button>
  </div>
  <div className="mt-6 flex flex-wrap items-end justify-between gap-3"><h2 className="edu-heading">Historical values · {f.district}</h2><p className="edu-muted text-sm" aria-live="polite">{filtered.length} matching records · page {active} of {maxPage}</p></div>
  <ul className="mt-4 grid gap-3">{filtered.slice((active-1)*PAGE_SIZE,active*PAGE_SIZE).map(c=>{
   const s=cutoffState(c,f.district);
   const delta=s.kind==="numeric"&&valid?compareCutoff(f.score,s.value):null;
   return <li key={c.course+"\u0000"+c.university} className="edu-card"><div className="grid gap-5 sm:grid-cols-[1fr_auto]"><div><h3 className="text-lg font-semibold">{c.id?<Link href={"/university/sri-lanka/courses/"+c.id} className="underline underline-offset-4">{c.course}</Link>:c.course}</h3><p className="edu-muted mt-1">{c.university}</p><p className="edu-muted mt-2 text-xs">{c.allIslandMerit?"All-island merit flag · ":""}{c.aptitudeTest?"Aptitude/practical flag · ":""}2025/2026 imported historical figure</p></div><div className="min-w-0 rounded-xl bg-[#f0f7f4] p-4 sm:min-w-[210px]"><p className="edu-muted text-xs">{f.district} cutoff</p><p className="mt-1 text-2xl font-semibold tabular-nums">{s.kind==="numeric"?s.value.toFixed(4):s.kind==="nqc"?"NQC":"Not available"}</p>{s.kind==="nqc"&&<p className="edu-muted text-xs mt-1">No Qualified Candidates; not zero.</p>}{delta&&<><p className="mt-2 text-sm font-semibold">{delta.relation==="equal"?"Equal to":delta.relation==="above"?"Above":"Below"} the historical figure</p><p className="edu-muted text-xs">Difference: {delta.difference.toFixed(4)}</p></>}</div></div><div className="mt-4 flex flex-wrap items-center gap-3"><a className="edu-secondary" href={PDF+"#page="+c.sourcePage}>Official PDF · page {c.sourcePage}</a>{c.id&&<SaveCourse id={c.id}/>}</div></li>
  })}</ul>
  {!filtered.length&&<p className="edu-card mt-4">No matching historical records. Try another filter.</p>}
  {maxPage>1&&<div className="mt-5 flex items-center justify-between gap-3"><button type="button" className="edu-secondary" disabled={active<=1} onClick={()=>setPage(active-1)}>Previous</button><span className="text-sm">Page {active} of {maxPage}</span><button type="button" className="edu-secondary" disabled={active>=maxPage} onClick={()=>setPage(active+1)}>Next</button></div>}
  <aside className="edu-card mt-8"><h2 className="text-xl font-semibold">Sources and limitations</h2><p className="edu-muted mt-3 leading-7">Recorded figures reflect the 2025/2026 admission cycle, based on the 2025 A/L examination after re-scrutiny. They do not establish future selection, general eligibility or course-specific conditions. Check the exact programme, selection basis and official footnotes.</p><p className="mt-4 text-sm"><a className="underline font-semibold" href={PDF}>Official UGC minimum Z-scores</a></p><p className="mt-2 text-sm">University cut-off marks from <a className="underline font-semibold" href="https://hirantha.me/updates/university-cutoff-marks">hirantha.me</a>, based on the UGC list. <a className="underline" href="https://github.com/HiranthaSandaruwan/sri-lanka-university-cutoff-marks">Source data</a> is provided under <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; four source aptitude flags were corrected. Automated source agreement is recorded, not manual sign-off or approval for public release.</p></aside>
 </section>;
}
