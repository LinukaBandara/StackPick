"use client";
import {useState} from "react";
import Link from "next/link";
import type {InternationalGuide} from "@/lib/university/international-guides";
export default function DestinationCompare({guides}:{guides:readonly InternationalGuide[]}){
 const [chosen,setChosen]=useState<string[]>(["united-kingdom","australia"]);
 const [notes,setNotes]=useState<Record<string,string>>({});
 const selected=guides.filter(g=>chosen.includes(g.slug));
 return <div className="mt-7">
  <fieldset className="edu-card"><legend className="px-2 text-lg font-semibold">Select up to three study destinations</legend><div className="flex flex-wrap gap-3">{guides.map(g=><label key={g.slug} className="flex min-h-11 items-center gap-2 rounded-xl border border-[#aaa2be] bg-white px-4 py-2 text-sm font-semibold"><input type="checkbox" className="h-5 w-5 accent-[#5942b7]" checked={chosen.includes(g.slug)} disabled={chosen.length>=3&&!chosen.includes(g.slug)} onChange={e=>setChosen(prev=>e.target.checked&&prev.length<3?[...prev,g.slug]:prev.filter(s=>s!==g.slug))}/>{g.name}</label>)}</div><p className="edu-muted mt-3 text-sm" role="status">{chosen.length} selected</p></fieldset>
  {selected.length===0?<p className="edu-card mt-5">Choose a destination to begin comparing.</p>:<div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{selected.map(g=><article key={g.slug} className="edu-card"><h2 className="text-2xl font-semibold">{g.name}</h2><p className="edu-muted mt-2 text-sm">{g.region}</p><p className="mt-4 leading-7">{g.introduction}</p><h3 className="mt-5 font-semibold">Where to research</h3><ul className="mt-3 space-y-3 text-sm leading-6"><li><a className="underline" href={g.search.url}>{g.search.label}</a></li><li><a className="underline" href={g.funding.url}>{g.funding.label}</a></li>{g.steps.map(s=><li key={s.title}><strong>{s.title}</strong><p>{s.text}</p><a className="underline" href={s.source.url}>{s.source.label}</a></li>)}</ul><label className="mt-5 block text-sm font-semibold" htmlFor={"note-"+g.slug}>Your research notes (optional)</label><textarea id={"note-"+g.slug} rows={3} maxLength={500} className="edu-input mt-2" placeholder="Course, deadline, requirements to check" value={notes[g.slug]||""} onChange={e=>setNotes(prev=>({...prev,[g.slug]:e.target.value}))}/><Link href={"/university/international/"+g.slug} className="edu-secondary mt-4">Full country guide</Link></article>)}</div>}
  <p className="edu-muted mt-5 text-sm leading-6">Notes stay in this page's memory and disappear when reloaded. Do not enter sensitive personal information. Country guides are research starting points; eligibility, current fees and deadlines must be verified with the institution.</p>
 </div>;
}
