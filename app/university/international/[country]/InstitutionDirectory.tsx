"use client";
import { useState } from "react";
import { getInternationalInstitutions, type DirectoryAuthority, INSTITUTION_SOURCE_DATE } from "@/lib/university/international-institutions";
export default function InstitutionDirectory({country,authority}:{country:string;authority:DirectoryAuthority}){
 const [query,setQuery]=useState("");
 const institutions=getInternationalInstitutions(country,query);
 return <section className="mt-10" aria-labelledby="institution-directory">
  <h2 id="institution-directory" className="edu-heading">Find and check institutions</h2>
  <div className="mt-5 grid gap-4 md:grid-cols-2">
   <article className="edu-card"><h3 className="text-xl font-semibold">Search the wider directory</h3><p className="edu-muted mt-3 leading-7">Explore the current official search resource for programmes and institutions beyond our selected examples.</p><a className="edu-primary mt-5" href={authority.search.url}>{authority.search.label}</a></article>
   <article className="edu-card"><h3 className="text-xl font-semibold">Confirm recognition</h3><p className="edu-muted mt-3 leading-7">{authority.note}</p><a className="edu-secondary mt-5" href={authority.recognition.url}>{authority.recognition.label}</a></article>
  </div>
  <div className="mt-7"><h3 className="text-xl font-semibold">Selected university examples</h3><p className="edu-muted mt-2 text-sm leading-6">Official university source review dates are shown on each card. These examples are not rankings, a complete dataset, or confirmation of eligibility or accreditation.</p></div>
  <label className="mt-4 block text-sm font-semibold" htmlFor="international-school-search">Filter examples</label>
  <div className="mt-2 flex flex-wrap gap-2"><input id="international-school-search" className="edu-input max-w-md" value={query} onChange={e=>setQuery(e.target.value)} placeholder="University name"/>{query&&<button className="edu-secondary" onClick={()=>setQuery("")}>Clear search</button>}</div>
  <p className="edu-muted mt-3 text-sm" aria-live="polite">{institutions.length} {institutions.length===1?"example":"examples"}</p>
  <div className="mt-3 grid gap-4 sm:grid-cols-2">{institutions.map(i=><article className="edu-card" key={i.id}><h4 className="text-lg font-semibold">{i.name}</h4><p className="edu-muted mt-3 leading-7">{i.note}</p><p className="edu-muted mt-2 text-xs">Source checked {i.reviewedAt??INSTITUTION_SOURCE_DATE}</p><a className="mt-4 inline-flex font-semibold underline underline-offset-4" href={i.source.url}>{i.source.label}</a></article>)}</div>
  {!institutions.length&&<p className="edu-card mt-4">No matching local example. Use the official search resource above for wider coverage.</p>}
 </section>
}
