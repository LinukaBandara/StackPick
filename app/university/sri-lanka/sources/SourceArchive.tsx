"use client";
import {useState} from "react";
import type {CheckerLanguage} from "@/lib/university/sri-lanka/checker-language";
import {ARCHIVE_COPY} from "@/lib/university/sri-lanka/archive-language";
import {scopeText} from "@/lib/university/sri-lanka/history-language";
import Link from "next/link";
import sources from "@/data/university/sri-lanka/historical-sources.json";
export default function SourceArchive() {
 const [lang,setLang]=useState<CheckerLanguage>("en");
 const c=ARCHIVE_COPY[lang];
 const count=sources.filter(s=>s.url).length;
 return <div lang={lang} className="edu-wrap edu-section">
  <div className="flex flex-wrap items-center justify-between gap-3"><Link className="edu-secondary" href="/university/sri-lanka">{c.back}</Link><div><label htmlFor="source-language" className="text-sm font-semibold">{c.language}</label><select id="source-language" value={lang} onChange={e=>setLang(e.target.value as CheckerLanguage)} className="edu-input mt-1"><option value="en" lang="en">English</option><option value="si" lang="si">සිංහල</option><option value="ta" lang="ta">தமிழ்</option></select></div></div>{c.preview&&<p className="edu-muted mt-4 text-sm">{c.preview}</p>}
  <div className="mt-7 grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
   <div><h1 className="edu-display">{c.heading}</h1><p className="edu-muted mt-5 max-w-2xl text-lg">{c.intro}</p></div>
   <aside className="edu-panel"><p className="edu-stat">{count} / {sources.length}</p><p className="mt-2 text-[#d0e4de]">{c.coverage}</p></aside>
  </div>
  <div className="mt-6 flex flex-wrap gap-3"><Link className="edu-primary" href="/university/sri-lanka/history">{c.multiple}</Link><Link className="edu-secondary" href="/university/sri-lanka/z-score">{c.single}</Link></div>
  <h2 className="edu-heading mt-10">{c.documents}</h2>
  <ul className="mt-5 grid gap-4 sm:grid-cols-2">{sources.map(s=><li key={s.year} className="edu-card"><p className="edu-kicker">{s.url?c.located:c.missing}</p><h3 className="mt-2 text-2xl font-semibold">{s.year}</h3><p className="edu-muted mt-2 text-sm capitalize">{scopeText(s.year,s.scope,lang)}</p>{s.format==="scanned"&&<p className="edu-muted mt-2 text-sm">{c.scan}</p>}{s.url?<a className="edu-secondary mt-4" href={s.url}>{c.open} {s.year} {c.pdf}</a>:<p className="edu-muted mt-4 text-sm">{c.unavailable}</p>}</li>)}</ul>
  <section className="edu-card mt-6"><h2 className="text-xl font-semibold">{c.current}</h2><p className="edu-muted mt-2">{c.currentNote}</p><a className="edu-secondary mt-4" href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf">{c.handbook}</a><p className="mt-4"><Link className="underline" href="/university/methodology">{c.method}</Link></p></section>
 </div>;
}
