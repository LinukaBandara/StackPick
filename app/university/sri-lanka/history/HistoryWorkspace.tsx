"use client";
import { useState } from "react";
import sources from "@/data/university/sri-lanka/historical-sources.json";
import type {HistoryEntry} from "@/lib/university/sri-lanka/history-workspace";
import {summarizeHistory} from "@/lib/university/sri-lanka/history-workspace";
const available=sources.filter(s=>s.url);
const fresh=()=>available.slice(0,2).map(s=>({year:s.year,value:"",confirmed:false}));
export default function HistoryWorkspace(){
 const [score,setScore]=useState(""),[entries,setEntries]=useState<HistoryEntry[]>(fresh),[same,setSame]=useState(false),[show,setShow]=useState(false);
 const result=show&&same?summarizeHistory(score,entries,available.map(s=>s.year)):null;
 const change=(i:number, data:Partial<HistoryEntry>)=>{setEntries(old=>old.map((entry,j)=>i===j?{...entry,...data}:entry));setShow(false);setSame(false);};
 const add=()=>{const next=available.find(s=>!entries.some(e=>e.year===s.year));if(next&&entries.length<5){setEntries([...entries,{year:next.year,value:"",confirmed:false}]);setShow(false);setSame(false);}};
 return <form className="mt-8 grid gap-6" onSubmit={e=>{e.preventDefault();setShow(true);}}>
  <section className="edu-card"><h2 className="edu-heading">Your reference score</h2><label htmlFor="history-score" className="mt-5 block font-semibold">Your Z-score</label><input id="history-score" className="edu-input mt-2 max-w-xs" value={score} onChange={e=>{setScore(e.target.value);setShow(false);}} inputMode="decimal" maxLength={12} autoComplete="off" required/><p className="edu-muted mt-3 text-sm">Use the same university, course and district for each row; verify selection basis and syllabus. Different cycles may not be comparable.</p></section>
  <section className="edu-card"><h2 className="edu-heading">Historical observations</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{entries.map((entry,i)=>{
   const source=available.find(s=>s.year===entry.year)!;
   return <fieldset key={i} className="min-w-0 rounded-xl border border-[#d6e0dc] p-4"><legend className="px-2 font-semibold">Observation {i+1}</legend>
    <label className="block text-sm font-semibold" htmlFor={"year-"+i}>Academic year</label><select id={"year-"+i} value={entry.year} className="edu-input mt-2" onChange={e=>change(i,{year:e.target.value,value:"",confirmed:false})}>{available.map(s=><option key={s.year} value={s.year} disabled={s.year!==entry.year&&entries.some(x=>x.year===s.year)}>{s.year}</option>)}</select>
    <a className="mt-3 block font-semibold underline" href={source.url!}>Open {entry.year} official PDF</a><p className="edu-muted mt-1 text-sm">Edition: {source.scope}</p>
    <label htmlFor={"cutoff-"+i} className="mt-4 block text-sm font-semibold">Official cutoff or NQC</label><input id={"cutoff-"+i} value={entry.value} className="edu-input mt-2" onChange={e=>change(i,{value:e.target.value,confirmed:false})} maxLength={12} inputMode="text" autoComplete="off" required/>
    <label className="mt-4 flex items-start gap-3 text-sm"><input type="checkbox" checked={entry.confirmed} onChange={e=>change(i,{confirmed:e.target.checked})} className="mt-1 h-5 w-5 shrink-0"/>I checked this value and the applicable footnotes.</label>
    {entries.length>2&&<button type="button" className="edu-secondary mt-4" onClick={()=>{setEntries(entries.filter((_,j)=>i!==j));setShow(false);setSame(false);}}>Remove observation {i+1}</button>}
   </fieldset>})}</div>
   <button type="button" className="edu-secondary mt-5" onClick={add} disabled={entries.length>=5}>Add another year</button>
   <label className="mt-5 flex gap-3 text-sm"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0" checked={same} onChange={e=>{setSame(e.target.checked);setShow(false);}}/>I confirmed the same course, institution, district, selection basis and comparability of the selected editions.</label>
   <div className="mt-5 flex flex-wrap gap-3"><button type="submit" className="edu-primary" disabled={!same||entries.some(e=>!e.confirmed)}>Compare observations</button><button type="button" className="edu-secondary" onClick={()=>{setEntries(fresh());setScore("");setSame(false);setShow(false);}}>Reset history</button></div>
  </section>
  <div aria-live="polite">{show&&<section className="edu-card"><h2 className="edu-heading">Your historical comparisons</h2>{result?<><ul className="mt-4 grid gap-3 sm:grid-cols-2">{result.map(r=><li key={r.year} className="rounded-xl border border-[#d6e0dc] p-4"><h3 className="font-semibold">{r.year}</h3><p className="edu-muted mt-2 text-sm">Entered value: {r.value}</p><p className="mt-2 font-semibold">{r.status==="nqc"?"NQC — no numerical comparison":r.status==="equal"?"Equal to entered value":r.status==="above"?"Above entered value":"Below entered value"}</p>{r.difference!==undefined&&<p className="mt-1 text-sm">Difference: {r.difference.toFixed(4)}</p>}</li>)}</ul><p className="edu-muted mt-4 text-sm">These are separate historical arithmetic comparisons, not forecasts, rankings, eligibility decisions or admission probabilities. NQC is not zero.</p></>:<p className="mt-3">Check your score, distinct years and cutoff formats. Enter decimals with at most four decimal places, or NQC for a cutoff.</p>}</section>}</div>
 </form>;
}
