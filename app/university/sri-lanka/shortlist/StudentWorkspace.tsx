"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import StudentIcon from "@/components/university/StudentIcon";
import { useShortlist } from "@/components/university/useShortlist";
import SaveCourse from "@/components/university/SaveCourse";
import { changeCompare, MAX_SAVED } from "@/lib/university/shortlist";

type Item = { id: string; title: string; institution: string; cycle: string; aptitude: boolean; qualification?: string; duration?: string; location?: string; faculty?: string; source?: string; reviewedAt?: string };
const tasks = [
  "Read the official handbook for the relevant admission cycle.",
  "Check the programme's official subject and aptitude requirements.",
  "Confirm application dates and the official submission route.",
  "Review course choices and discuss questions with a trusted counselor.",
  "Check the official application instructions before submitting."
];
const unavailable = "Not yet verified";
const rows: { label: string; value: (p: Item) => string }[] = [
  { label: "Institution", value: p => p.institution },
  { label: "Admission cycle", value: p => p.cycle },
  { label: "Qualification", value: p => p.qualification ?? unavailable },
  { label: "Duration", value: p => p.duration ?? unavailable },
  { label: "Faculty", value: p => p.faculty ?? unavailable },
  { label: "Location", value: p => p.location ?? unavailable },
  { label: "Aptitude flag", value: p => p.aptitude ? "Flagged in source table; confirm officially" : "Not flagged; confirm officially" },
  { label: "Programme requirements", value: () => unavailable },
  { label: "Historical cutoffs", value: () => unavailable },
  { label: "Metadata reviewed", value: p => p.reviewedAt ?? unavailable },
];
export default function StudentWorkspace({ items }: { items: Item[] }) {
  const { ids, clear } = useShortlist();
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(["", "", ""]);
  const [checked, setChecked] = useState<boolean[]>(tasks.map(() => false));
  const byId = useMemo(() => new Map(items.map(p => [p.id, p])), [items]);
  const saved = ids.flatMap(id => byId.has(id) ? [byId.get(id)!] : []);
  const matched = query.trim() ? items.filter(p => (p.title + " " + p.institution).toLowerCase().includes(query.trim().toLowerCase())).slice(0, 12) : [];
  const compared = picked.flatMap(id => byId.has(id) ? [byId.get(id)!] : []);
  return <div className="mt-8 grid gap-6">
    <section className="edu-card edu-no-print">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-semibold">Saved degrees</h2><p className="edu-muted mt-1 text-sm">{saved.length} saved · up to {MAX_SAVED}. Saving stores only public course IDs in this browser when storage is available.</p></div><button type="button" className="edu-secondary" disabled={!ids.length} onClick={clear}>Clear shortlist</button></div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">{saved.map(p => <li key={p.id} className="edu-saved-tile"><span className="edu-course-icon"><StudentIcon name="bookmark"/></span><Link href={`/university/sri-lanka/courses/${p.id}`} className="font-semibold underline">{p.title}</Link><p className="edu-muted mb-3 text-sm">{p.institution}</p><SaveCourse id={p.id}/></li>)}</ul>
      {!saved.length && <div className="edu-empty-state mt-4"><span className="edu-course-icon"><StudentIcon name="bookmark"/></span><h3 className="font-semibold">Nothing saved yet.</h3><p className="edu-muted mt-2 text-sm">Save degrees you want to explore later.</p><Link href="/university/sri-lanka/courses" className="edu-primary mt-4">Browse courses</Link></div>}
      <label htmlFor="workspace-search" className="mt-6 block text-sm font-semibold">Search public course names</label>
      <input id="workspace-search" type="search" value={query} onChange={event => setQuery(event.target.value)} className="edu-input mt-2" placeholder="e.g. computing or Moratuwa" autoComplete="off"/>
      <p aria-live="polite" className="edu-muted mt-2 text-sm">{query.trim() ? matched.length ? `Showing up to ${matched.length} results` : "No matching courses" : "Enter a title or institution."}</p>
      <ul className="mt-4 divide-y divide-[#d6e0dc]">{matched.map(p => <li className="flex flex-wrap items-center justify-between gap-3 py-3" key={p.id}><div className="min-w-0"><Link href={`/university/sri-lanka/courses/${p.id}`} className="font-semibold underline">{p.title}</Link><p className="edu-muted text-sm">{p.institution}</p></div><SaveCourse id={p.id}/></li>)}</ul>
    </section>
    <section className="edu-card">
      <h2 className="text-xl font-semibold">Compare up to three programmes</h2><p className="edu-muted mt-2 text-sm">Only sourced fields appear; missing values are not estimated. No rankings or admission probability.</p>
      <div className="edu-no-print mt-5 grid gap-3 md:grid-cols-3">{picked.map((id,index) => <div key={index}><label className="mb-1 block text-sm font-semibold" htmlFor={`compare-${index}`}>Programme {index+1}</label><select className="edu-input" id={`compare-${index}`} value={id} onChange={event => setPicked(old => changeCompare(old,index,event.target.value))}><option value="">Choose a programme</option>{items.map(p => <option key={p.id} value={p.id} disabled={picked.some((x,i) => x===p.id && i!==index)}>{p.title} — {p.institution}</option>)}</select></div>)}</div>
      {compared.length ? <div className="edu-compare mt-6">
        <div className="hidden md:block overflow-x-auto"><table className="w-full table-fixed text-left text-sm"><caption className="sr-only">Comparison of selected programme information</caption><thead><tr className="border-b border-[#d6e0dc]"><th scope="col" className="p-3">Field</th>{compared.map(p => <th scope="col" className="p-3" key={p.id}><Link href={`/university/sri-lanka/courses/${p.id}`} className="underline">{p.title}</Link></th>)}</tr></thead><tbody>{rows.map(r => <tr key={r.label} className="border-b border-[#d6e0dc]"><th scope="row" className="p-3 font-medium">{r.label}</th>{compared.map(p => <td key={p.id} className="p-3 align-top">{r.value(p)}</td>)}</tr>)}<tr><th scope="row" className="p-3">Official source</th>{compared.map(p => <td key={p.id} className="p-3">{p.source ? <a className="underline" href={p.source} target="_blank" rel="noreferrer">Official programme page</a> : unavailable}</td>)}</tr></tbody></table></div>
        <div className="grid gap-4 md:hidden">{compared.map(p => <article key={p.id} className="rounded-xl border border-[#d6e0dc] p-4"><h3 className="font-semibold"><Link className="underline" href={`/university/sri-lanka/courses/${p.id}`}>{p.title}</Link></h3><dl className="mt-3 space-y-3 text-sm">{rows.map(r => <div key={r.label}><dt className="edu-muted font-medium">{r.label}</dt><dd>{r.value(p)}</dd></div>)}<div><dt className="edu-muted font-medium">Official source</dt><dd>{p.source ? <a href={p.source} target="_blank" rel="noreferrer" className="underline">Official programme page</a> : unavailable}</dd></div></dl></article>)}</div>
      </div> : <p className="edu-muted mt-5 text-sm">Choose programmes to see their information side by side.</p>}
    </section>
    <section className="edu-card">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-semibold">Application checklist</h2><p className="edu-muted text-sm" aria-live="polite">{checked.filter(Boolean).length} of {tasks.length} completed</p></div>
      <progress className="edu-checklist-progress mt-4 h-2 w-full accent-[#5942b7]" value={checked.filter(Boolean).length} max={tasks.length} aria-label="Application checklist progress"/>
      <ul className="mt-4 space-y-3">{tasks.map((task,i) => <li key={task}><label className="edu-task flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border border-[#d6e0dc] p-3 text-sm"><input type="checkbox" checked={checked[i]} onChange={event => setChecked(old => old.map((v,j) => j===i ? event.target.checked : v))} className="mt-1 h-5 w-5 shrink-0 accent-[#0d4c55]"/><span>{task}</span></label></li>)}</ul>
      <p className="edu-muted mt-4 text-sm">Checklist and comparison selections reset on refresh. Print a copy if you want to keep them. No personal grades or scores are included.</p>
      <div className="edu-no-print mt-5 flex flex-wrap gap-3"><button className="edu-primary" type="button" onClick={() => window.print()}>Print workspace</button><button className="edu-secondary" type="button" onClick={() => setChecked(tasks.map(() => false))}>Reset checklist</button><a className="edu-secondary" href="https://www.ugc.ac.lk/" target="_blank" rel="noreferrer">Official UGC website</a></div>
    </section>
  </div>;
}
