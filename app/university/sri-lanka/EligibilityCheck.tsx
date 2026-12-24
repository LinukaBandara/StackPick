"use client";
import { useMemo, useState } from "react";

export default function EligibilityCheck() {
  const [subjects, setSubjects] = useState("");
  const [attempts, setAttempts] = useState("");
  const [paper, setPaper] = useState("");
  const [previous, setPrevious] = useState("");

  const result = useMemo(() => {
    if (!subjects || !attempts || !paper) return null;
    if (subjects === "no") return { title: "The minimum subject-grade condition is not met", body: "The current UGC notice requires at least an S grade in each of three approved subjects in one sitting. Check the official handbook for your examination year and any applicable special provisions." };
    if (Number(attempts) > 3) return { title: "The attempt limit appears to be exceeded", body: "The current UGC notice specifies a maximum of three attempts. Confirm your individual circumstances with the UGC before making an application decision." };
    if (paper === "yes" || (paper === "no" && previous === "yes")) return { title: "The published minimum conditions appear to be met", body: "This is a basic rule check against the 2025/2026 UGC notice only. It does not confirm course-specific eligibility or university selection." };
    if (paper === "no" && previous === "no") return { title: "The Common General Paper condition is not met", body: "The current notice says a 30% minimum is required. A qualifying result from a previous attempt within the permitted three attempts may be considered." };
    return { title: "Check your previous Common General Paper result", body: "The current UGC notice allows a 30% result from a previous attempt within the three-attempt limit to be considered. If unsure, confirm with UGC." };
  }, [subjects, attempts, paper, previous]);

  const choice = (value: string, label: string, selected: string, set: (v: string) => void) => <button type="button" onClick={() => set(value)} aria-pressed={selected === value} className={`rounded-full border px-5 py-2.5 text-sm transition ${selected === value ? "border-[#001D39] bg-[#001D39] text-white" : "border-[#D2D2D7] bg-white text-[#1D1D1F] hover:border-[#8E8E93]"}`}>{label}</button>;

  return <section className="rounded-[24px] border border-[#D2D2D7] bg-white p-5 sm:p-7">
    <div className="mb-7"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">BASIC ELIGIBILITY CHECK</p><h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">Check the published minimum conditions.</h2><p className="mt-2 text-sm leading-6 text-[#6E6E73]">For the 2025/2026 UGC admission notice, based on the 2025 A/L examination. This is not a placement prediction.</p></div>
    <div className="grid gap-6">
      <fieldset><legend className="mb-3 text-sm font-semibold">Did you obtain at least an S grade in all three approved A/L subjects in one sitting?</legend><div className="flex flex-wrap gap-2">{choice("yes","Yes",subjects,setSubjects)}{choice("no","No",subjects,setSubjects)}</div></fieldset>
      <fieldset><legend className="mb-3 text-sm font-semibold">How many times have you sat the A/L examination?</legend><div className="flex flex-wrap gap-2">{["1","2","3","4"].map(v => choice(v,v === "4" ? "4 or more" : v,attempts,setAttempts))}</div></fieldset>
      <fieldset><legend className="mb-3 text-sm font-semibold">Did you obtain at least 30% for the Common General Paper?</legend><div className="flex flex-wrap gap-2">{choice("yes","Yes",paper,setPaper)}{choice("no","No",paper,setPaper)}{choice("unsure","Not sure",paper,setPaper)}</div></fieldset>
      {paper === "no" && Number(attempts) <= 3 && attempts !== "" && <fieldset className="rounded-2xl bg-[#F5F5F7] p-4"><legend className="mb-3 text-sm font-semibold">Did you obtain 30% or more in a previous attempt within your three permitted attempts?</legend><div className="flex flex-wrap gap-2">{choice("yes","Yes",previous,setPrevious)}{choice("no","No",previous,setPrevious)}{choice("unsure","Not sure",previous,setPrevious)}</div></fieldset>}
      {result && <div aria-live="polite" className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-5"><p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6E6E73]">YOUR CHECK</p><h3 className="mt-2 text-lg font-semibold tracking-[-0.02em]">{result.title}</h3><p className="mt-2 text-sm leading-6 text-[#6E6E73]">{result.body}</p></div>}
      <p className="text-xs leading-5 text-[#6E6E73]">Your answers are processed in this browser and are not submitted to StackPick.</p>
    </div>
  </section>;
}