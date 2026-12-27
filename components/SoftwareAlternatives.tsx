"use client";
import {useState} from "react";
import Link from "next/link";
type Profile={slug:string;name:string;category:string;tagline:string;alternatives:{name:string;href:string;reason:string}[];comparisons:{title:string;href:string}[]};
export default function SoftwareAlternatives({profiles}:{profiles:Profile[]}){
 const [slug,setSlug]=useState("");
 const profile=profiles.find(p=>p.slug===slug);
 return <div className="mt-8"><label htmlFor="current-product" className="text-sm font-semibold">Software you are considering replacing</label><select id="current-product" value={slug} onChange={e=>setSlug(e.target.value)} className="mt-2 block min-h-12 w-full max-w-xl rounded-xl border border-[#939399] bg-white px-4 text-base"><option value="">Choose software</option>{profiles.map(p=><option value={p.slug} key={p.slug}>{p.name}</option>)}</select>
 {profile?<section className="mt-6" aria-live="polite"><h2 className="text-2xl font-semibold">Alternatives to {profile.name}</h2><p className="mt-2 text-sm text-[#55555d]">{profile.tagline}</p>{profile.alternatives.length>0?<div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{profile.alternatives.map(a=><article key={a.href} className="rounded-3xl border border-[#d2d2d7] p-5"><h3 className="text-lg font-semibold">{a.name}</h3><p className="mt-3 text-sm leading-6">{a.reason}</p><Link href={a.href} className="mt-4 inline-flex min-h-11 items-center font-semibold underline">Explore {a.name}</Link></article>)}</div>:<p className="mt-4">No curated alternatives are available for this profile. Use the full catalogue to research options.</p>}
 {profile.comparisons.length>0&&<div className="mt-6 rounded-2xl bg-[#f5f5f7] p-5"><h3 className="font-semibold">Related comparisons</h3><ul className="mt-3 space-y-3">{profile.comparisons.map(c=><li key={c.href}><Link href={c.href} className="underline">{c.title}</Link></li>)}</ul></div>}<p className="mt-5 text-sm leading-6 text-[#55555d]">These are editorially linked research options, not a claim of feature parity or a ranked recommendation. Test export and import compatibility before switching.</p></section>:<p className="mt-5 text-sm text-[#55555d]">Choose a product to see its existing researched alternatives and related comparisons.</p>}
 </div>;
}
