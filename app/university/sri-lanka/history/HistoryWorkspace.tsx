"use client";
import { useState } from "react";
import sources from "@/data/university/sri-lanka/historical-sources.json";
import type {HistoryEntry} from "@/lib/university/sri-lanka/history-workspace";
import {HISTORY_COPY,scopeText} from "@/lib/university/sri-lanka/history-language";
import type {CheckerLanguage} from "@/lib/university/sri-lanka/checker-language";
import {summarizeHistory,describeHistory,parseHistoryPaste} from "@/lib/university/sri-lanka/history-workspace";
const available=sources.filter(s=>s.url);
const fresh=()=>available.slice(0,2).map(s=>({year:s.year,value:"",confirmed:false}));
export default function HistoryWorkspace(){
 const [score,setScore]=useState(""),[entries,setEntries]=useState<HistoryEntry[]>(fresh),[same,setSame]=useState(false),[show,setShow]=useState(false);
 const [paste,setPaste]=useState(""),[importError,setImportError]=useState(false);
 const [lang,setLang]=useState<CheckerLanguage>("en");
 const c=HISTORY_COPY[lang];
 const result=show&&same?summarizeHistory(score,entries,available.map(s=>s.year)):null;
 const summary=result?describeHistory(score,entries,available.map(s=>s.year)):null;
 const change=(i:number, data:Partial<HistoryEntry>)=>{setEntries(old=>old.map((entry,j)=>i===j?{...entry,...data}:entry));setShow(false);setSame(false);};
 const add=()=>{const next=available.find(s=>!entries.some(e=>e.year===s.year));if(next&&entries.length<available.length){setEntries([...entries,{year:next.year,value:"",confirmed:false}]);setShow(false);setSame(false);}};
 return <form lang={lang} className="mt-8 grid gap-6" onSubmit={e=>{e.preventDefault();setShow(true);}}>
  <div className="edu-card"><label htmlFor="history-language" className="font-semibold">{c.language}</label><select id="history-language" className="edu-input mt-2 max-w-xs" value={lang} onChange={e=>setLang(e.target.value as CheckerLanguage)}><option value="en" lang="en">English</option><option value="si" lang="si">සිංහල</option><option value="ta" lang="ta">தமிழ்</option></select>{c.preview&&<p className="edu-muted mt-3 text-sm">{c.preview}</p>}</div>
  <section className="edu-card"><h2 className="edu-heading">{c.scoreHeading}</h2><label htmlFor="history-score" className="mt-5 block font-semibold">{c.score}</label><input id="history-score" className="edu-input mt-2 max-w-xs" value={score} onChange={e=>{setScore(e.target.value);setShow(false);}} inputMode="decimal" maxLength={12} autoComplete="off" required/><p className="edu-muted mt-3 text-sm">{c.guidance}</p></section>
  <section className="edu-card"><h2 className="edu-heading">{c.observations}</h2><details className="mt-4 rounded-xl border border-[#d6e0dc] p-4"><summary className="cursor-pointer font-semibold">{c.importLabel}</summary><label htmlFor="history-paste" className="mt-3 block text-sm font-semibold">{c.importGuide}</label><textarea id="history-paste" className="edu-input mt-2" rows={4} maxLength={1024} placeholder={"2025/2026,1.2345\n2024/2025,NQC"} value={paste} onChange={e=>{setPaste(e.target.value);setImportError(false);}}/><button type="button" className="edu-secondary mt-3" onClick={()=>{const rows=parseHistoryPaste(paste,available.map(s=>s.year));if(!rows){setImportError(true);return;}setEntries(rows);setSame(false);setShow(false);setPaste("");setImportError(false);}}>{c.importApply}</button>{importError&&<p role="alert" className="mt-2 text-sm">{c.importError}</p>}</details><div className="mt-5 grid gap-4 sm:grid-cols-2">{entries.map((entry,i)=>{
   const source=available.find(s=>s.year===entry.year)!;
   return <fieldset key={i} className="min-w-0 rounded-xl border border-[#d6e0dc] p-4"><legend className="px-2 font-semibold">{c.observation} {i+1}</legend>
    <label className="block text-sm font-semibold" htmlFor={"year-"+i}>{c.year}</label><select id={"year-"+i} value={entry.year} className="edu-input mt-2" onChange={e=>change(i,{year:e.target.value,value:"",confirmed:false})}>{available.map(s=><option key={s.year} value={s.year} disabled={s.year!==entry.year&&entries.some(x=>x.year===s.year)}>{s.year}</option>)}</select>
    <a className="mt-3 block font-semibold underline" href={source.url!}>{c.open} {entry.year} {c.pdf}</a><p className="edu-muted mt-1 text-sm">{c.edition}: {scopeText(source.year,source.scope,lang)}</p>
    <label htmlFor={"cutoff-"+i} className="mt-4 block text-sm font-semibold">{c.cutoff}</label><input id={"cutoff-"+i} value={entry.value} className="edu-input mt-2" onChange={e=>change(i,{value:e.target.value,confirmed:false})} maxLength={12} inputMode="text" autoComplete="off" required/>
    <label className="mt-4 flex items-start gap-3 text-sm"><input type="checkbox" checked={entry.confirmed} onChange={e=>change(i,{confirmed:e.target.checked})} className="mt-1 h-5 w-5 shrink-0"/>{c.confirm}</label>
    {entries.length>2&&<button type="button" className="edu-secondary mt-4" onClick={()=>{setEntries(entries.filter((_,j)=>i!==j));setShow(false);setSame(false);}}>{c.remove} {i+1}</button>}
   </fieldset>})}</div>
   <button type="button" className="edu-secondary mt-5" onClick={add} disabled={entries.length>=available.length}>{c.add}</button>
   <label className="mt-5 flex gap-3 text-sm"><input type="checkbox" className="mt-1 h-5 w-5 shrink-0" checked={same} onChange={e=>{setSame(e.target.checked);setShow(false);}}/>{c.same}</label>
   <div className="mt-5 flex flex-wrap gap-3"><button type="submit" className="edu-primary" disabled={!same||entries.some(e=>!e.confirmed)}>{c.compare}</button><button type="button" className="edu-secondary" onClick={()=>{setEntries(fresh());setScore("");setSame(false);setShow(false);setPaste("");setImportError(false);}}>{c.reset}</button></div>
  </section>
  <div aria-live="polite">{show&&<section className="edu-card"><h2 className="edu-heading">{c.results}</h2>{result?<><ul className="mt-4 grid gap-3 sm:grid-cols-2">{result.map(r=><li key={r.year} className="rounded-xl border border-[#d6e0dc] p-4"><h3 className="font-semibold">{r.year}</h3><p className="edu-muted mt-2 text-sm">{c.entered}: {r.value}</p><p className="mt-2 font-semibold">{r.status==="nqc"?c.nqc:r.status==="equal"?c.equal:r.status==="above"?c.above:c.below}</p>{r.difference!==undefined&&<p className="mt-1 text-sm">{c.difference}: {r.difference.toFixed(4)}</p>}</li>)}</ul>{summary&&<section className="mt-6 rounded-xl border border-[#d6e0dc] p-4"><h3 className="font-semibold">{c.summary}</h3><dl className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3"><div><dt className="edu-muted text-sm">{c.numeric}</dt><dd className="text-xl font-semibold tabular-nums">{summary.numeric}</dd></div><div><dt className="edu-muted text-sm">NQC</dt><dd className="text-xl font-semibold tabular-nums">{summary.nqc}</dd></div>{summary.min!==null&&<><div><dt className="edu-muted text-sm">{c.minimum}</dt><dd className="text-xl font-semibold tabular-nums">{summary.min.toFixed(4)}</dd></div><div><dt className="edu-muted text-sm">{c.maximum}</dt><dd className="text-xl font-semibold tabular-nums">{summary.max?.toFixed(4)}</dd></div><div><dt className="edu-muted text-sm">{c.median}</dt><dd className="text-xl font-semibold tabular-nums">{summary.median?.toFixed(5)}</dd></div></>}</dl><p className="edu-muted mt-3 text-sm">{c.summaryNote}</p></section>}<p className="edu-muted mt-4 text-sm">{c.caveat}</p></>:<p className="mt-3">{c.invalid}</p>}</section>}</div>
 </form>;
}
