"use client";
import {useState} from "react";
import Link from "next/link";
import CutoffExplorer from "./CutoffExplorer";
import {CHECKER_COPY,type CheckerLanguage,normalizeCheckerLanguage} from "@/lib/university/sri-lanka/checker-language";
import {matchText,type MatchCopyKey} from "@/lib/university/sri-lanka/match-language";
export default function CutoffExperience({districts,initialLanguage}:{districts:string[];initialLanguage:CheckerLanguage}){
 const [language,setLanguage]=useState(initialLanguage);
 const t=(key:MatchCopyKey)=>matchText(language,key);
 return <div className="edu-wrap edu-section edu-localized-match" lang={language}>
  <div className="edu-journey-header"><div className="flex flex-wrap items-center justify-between gap-3"><Link href="/university/sri-lanka" className="edu-match-back edu-muted text-sm underline">{t("← Sri Lanka")}</Link><label className="edu-match-language"><span>{t("Language")}</span><select aria-label={t("Language")} id="match-language" value={language} onChange={e=>setLanguage(normalizeCheckerLanguage(e.target.value))}><option value="en" lang="en">English</option><option value="si" lang="si">සිංහල</option><option value="ta" lang="ta">தமிழ்</option></select></label></div></div>
  <section className="edu-journey-header mt-4"><div><p className="edu-eyebrow">{t("2025/2026 · Review preview")}</p><h1 className="edu-display mt-4">{t("Find your")} <span className="edu-accent">{t("university matches.")}</span></h1><p className="edu-muted mt-3 text-sm max-w-2xl leading-6">{t("A few simple steps to explore your historical cutoff matches.")}</p>{language!=="en"&&<p className="edu-muted mt-2 text-xs">{CHECKER_COPY[language].preview}</p>}</div></section>
  <CutoffExplorer districts={districts} language={language}/>
  <details className="edu-source-details mt-6"><summary>{t("Data coverage and verification")}</summary><div className="mt-4"><p className="text-sm font-semibold text-[#5037a4]">{t("2025/2026 source coverage")}</p><div className="mt-5 flex flex-wrap gap-8"><div><strong>260</strong><p className="edu-muted mt-2 text-sm">{t("Course–institution pairs")}</p></div><div><strong>25</strong><p className="edu-muted mt-2 text-sm">{t("Districts")}</p></div></div><p className="edu-muted mt-5 text-sm leading-6">{t("6,500 score/NQC entries automatically cross-checked against the official PDF sequence. Not human-reviewed or an admission guarantee.")}</p></div></details>
  <div className="mt-6 flex flex-wrap gap-3"><Link className="edu-secondary" href="/university/sri-lanka/sources">{t("Official sources")}</Link></div>
 </div>;
}
