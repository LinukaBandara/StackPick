"use client";
import {useState} from "react";
import {calculate,type Tool} from "@/lib/tools/catalog";
const defaults=(tool:Tool)=>Object.fromEntries(tool.fields.map(f=>[f.id,f.initial]));
const numberFormat=new Intl.NumberFormat("en-US",{maximumFractionDigits:6});
export default function ToolkitCalculator({tool}:{tool:Tool}){
 const [values,setValues]=useState(()=>defaults(tool));
 const result=calculate(tool,values);
 const edu=tool.group==="university";
 return <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
  <form onSubmit={e=>e.preventDefault()} className={edu?"edu-card":"rounded-3xl border border-black/10 bg-white p-5 sm:p-8"}>
   <h2 className="text-xl font-semibold">Your inputs</h2>
   <div className="mt-5 grid gap-4 sm:grid-cols-2">
   {tool.fields.map(field=><div key={field.id} className="min-w-0"><label htmlFor={field.id} className="block text-sm font-semibold">{field.label}</label>{field.unit&&<span className="mt-1 block text-xs text-[#55555d]">{field.unit}</span>}
    <input id={field.id} type="number" inputMode="decimal" min={field.min} max={field.max} step={field.step===1?1:"any"} value={values[field.id]??""} onChange={e=>setValues(prev=>({...prev,[field.id]:e.target.value}))} className={edu?"edu-input mt-2":"mt-2 block min-h-12 w-full min-w-0 rounded-xl border border-[#939399] bg-white px-3 text-base text-[#1d1d1f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001D39]"} />
   </div>)}
   </div>
   <button type="button" onClick={()=>setValues(defaults(tool))} className={edu?"edu-secondary mt-6":"mt-6 min-h-11 rounded-full border border-[#909096] px-5 text-sm font-semibold"}>Reset example</button>
  </form>
  <section className={edu?"edu-card self-start":"self-start rounded-3xl border border-[#d2d2d7] bg-[#f5f5f7] p-5 sm:p-8"} aria-labelledby="result-heading">
   <h2 id="result-heading" className="text-xl font-semibold">{tool.resultLabel}</h2>
   <div aria-live="polite" aria-atomic="true" className="mt-4">
    {result.error!==undefined?<p className="rounded-xl bg-white p-4 text-sm text-[#8b2334]">{result.error}</p>:<><p className={edu?"break-words text-4xl font-semibold tracking-tight text-[#463292] sm:text-5xl":"break-words text-4xl font-semibold tracking-tight text-[#001D39] sm:text-5xl"}>{numberFormat.format(result.value)}</p><p className="mt-2 text-sm text-[#55555d]">{tool.unit}</p></>}
   </div>
   <p className="mt-6 border-t border-[#a9a9b3] pt-4 text-sm leading-6 text-[#424245]"><strong>Formula:</strong> {tool.formula}</p>
   <p className="mt-4 text-sm leading-6 text-[#424245]">{tool.note}</p>
  </section>
 </div>;
}
