"use client";
import {useState} from "react";
import Link from "next/link";
import {findProducts,type FinderProduct} from "@/lib/tools/finder";
export default function SmartSoftwareFinder({products}:{products:FinderProduct[]}){
 const [category,setCategory]=useState(""),[query,setQuery]=useState(""),[selected,setSelected]=useState<string[]>([]);
 const categories=[...new Set(products.map(p=>p.category))].sort();
 const matches=findProducts(products,category,query);
 const shortlist=products.filter(p=>selected.includes(p.slug));
 return <div className="mt-8">
  <div className="grid gap-4 rounded-3xl border border-[#d2d2d7] bg-[#f5f5f7] p-5 sm:grid-cols-2 sm:p-7">
   <label className="text-sm font-semibold">Software category<select className="mt-2 block min-h-12 w-full rounded-xl border border-[#939399] bg-white px-3 text-base" value={category} onChange={e=>setCategory(e.target.value)}><option value="">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
   <label className="text-sm font-semibold">Workflow or feature<input className="mt-2 block min-h-12 w-full rounded-xl border border-[#939399] bg-white px-3 text-base" placeholder="e.g. invoices, tasks, integrations" value={query} maxLength={120} onChange={e=>setQuery(e.target.value)}/></label>
  </div>
  <div className="mt-6 flex flex-wrap items-center justify-between gap-3"><p role="status" className="text-sm font-medium">{matches.length} matching profiles · {selected.length}/3 saved for comparison</p><button type="button" onClick={()=>{setQuery("");setCategory("");}} className="min-h-11 rounded-full border border-[#939399] px-4 text-sm font-semibold">Clear filters</button></div>
  {shortlist.length>0&&<section className="mt-5 rounded-3xl border border-[#d2d2d7] bg-[#f5f5f7] p-5"><h2 className="text-xl font-semibold">Your comparison</h2><div className="mt-4 grid gap-4 md:grid-cols-3">{shortlist.map(p=><div className="min-w-0 rounded-2xl bg-white p-4" key={p.slug}><h3 className="font-semibold">{p.name}</h3><p className="mt-2 text-sm leading-6"><strong>Plan:</strong> {p.freePlan}</p><p className="mt-2 text-sm leading-6"><strong>Trade-off:</strong> {p.tradeoffs[0]||"See profile."}</p><button type="button" className="mt-3 min-h-11 text-sm font-semibold underline" onClick={()=>setSelected(prev=>prev.filter(s=>s!==p.slug))}>Remove {p.name}</button></div>)}</div></section>}
  <section className="mt-7"><h2 className="text-xl font-semibold">Matching software</h2>{matches.length===0?<p className="mt-4 rounded-xl border border-[#d2d2d7] p-5">No exact text matches. Try a shorter search or another category.</p>:<div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{matches.map(p=><article key={p.slug} className="min-w-0 rounded-3xl border border-[#d2d2d7] p-5"><p className="text-xs font-semibold text-[#55555d]">{p.category}</p><h3 className="mt-2 text-xl font-semibold">{p.name}</h3><p className="mt-2 text-sm leading-6">{p.tagline}</p><p className="mt-3 text-sm leading-6 text-[#424245]">{p.pricingSummary}</p><div className="mt-4 flex flex-wrap gap-3"><Link className="min-h-11 inline-flex items-center font-semibold underline" href={"/software/"+p.slug}>Read profile</Link><button type="button" aria-pressed={selected.includes(p.slug)} disabled={selected.length>=3&&!selected.includes(p.slug)} onClick={()=>setSelected(prev=>prev.includes(p.slug)?prev.filter(s=>s!==p.slug):prev.length<3?[...prev,p.slug]:prev)} className="min-h-11 rounded-full border border-[#939399] px-4 text-sm font-semibold disabled:opacity-50">{selected.includes(p.slug)?"Remove":"Compare"}</button></div></article>)}</div>}</section>
 </div>;
}
