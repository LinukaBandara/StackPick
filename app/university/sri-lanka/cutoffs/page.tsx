"use client";

import { useMemo, useState } from "react";
import cutoffData from "@/data/university/sri-lanka/ugc-cutoffs-2025-2026.json";

type CutoffCourse = {
  course: string;
  university: string;
  allIslandMerit: boolean;
  aptitudeTest: boolean;
  districtCutoffs: Record<string, number | null>;
  nqcDistricts: string[];
};

const dataset = cutoffData as {
  admissionAcademicYear: string;
  examinationYear: number;
  reviewStatus: string;
  attribution: string;
  license: string;
  districts: string[];
  courses: CutoffCourse[];
};

export default function SriLankaCutoffsPage() {
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("Colombo");
  const [zScore, setZScore] = useState("");

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const score = zScore.trim() === "" ? null : Number(zScore);
    return dataset.courses.filter((item) => {
      const matchesQuery = !normalized || item.course.toLowerCase().includes(normalized) || item.university.toLowerCase().includes(normalized);
      const cutoff = item.districtCutoffs[district];
      const matchesScore = score === null || !Number.isFinite(score) || (cutoff !== null && score >= cutoff);
      return matchesQuery && matchesScore;
    });
  }, [query, district, zScore]);

  return (
    <main className="min-h-screen bg-white text-[#1D1D1F]">
      <div className="mx-auto max-w-[1120px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#6E6E73]">
          <a href="/university">University</a><span className="mx-2">/</span><a href="/university/sri-lanka">Sri Lanka</a><span className="mx-2">/</span><span>Historical cut-offs</span>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6E6E73]">SRI LANKA · 2025/2026 ADMISSION CYCLE</p>
        <h1 className="mt-4 max-w-[850px] text-4xl font-semibold leading-[1.06] tracking-[-0.05em] sm:text-6xl">Explore university cut-offs.</h1>
        <p className="mt-5 max-w-[740px] text-lg leading-8 text-[#6E6E73]">
          Compare your Z-score with the published historical figure for a course and district. This is a reference comparison, not an admission prediction.
        </p>

        <section aria-label="Cut-off filters" className="mt-10 grid gap-4 rounded-[24px] border border-[#D2D2D7] p-5 sm:grid-cols-[1.5fr_1fr_1fr] sm:p-6">
          <label className="block text-sm font-medium">
            Course or university
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search courses or universities" className="mt-2 w-full rounded-xl border border-[#D2D2D7] bg-white px-4 py-3 text-base font-normal outline-none focus:border-[#001D39]" />
          </label>
          <label className="block text-sm font-medium">
            District
            <select value={district} onChange={(event) => setDistrict(event.target.value)} className="mt-2 w-full rounded-xl border border-[#D2D2D7] bg-white px-4 py-3 text-base font-normal outline-none focus:border-[#001D39]">
              {dataset.districts.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium">
            Your Z-score <span className="font-normal text-[#6E6E73]">(optional)</span>
            <input inputMode="decimal" value={zScore} onChange={(event) => setZScore(event.target.value)} placeholder="e.g. 1.5234" className="mt-2 w-full rounded-xl border border-[#D2D2D7] bg-white px-4 py-3 text-base font-normal outline-none focus:border-[#001D39]" />
          </label>
        </section>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-sm text-[#6E6E73]">Matching course–institution options</p><p className="mt-1 text-2xl font-semibold tracking-tight">{results.length} <span className="text-base font-normal text-[#6E6E73]">of {dataset.courses.length}</span></p></div>
          <p className="text-xs text-[#6E6E73]">District: {district}</p>
        </div>

        <div className="mt-4 divide-y divide-[#E5E5EA] border-y border-[#E5E5EA]">
          {results.map((item) => {
            const cutoff = item.districtCutoffs[district];
            const hasScore = zScore.trim() !== "" && Number.isFinite(Number(zScore));
            return (
              <article key={item.course + item.university} className="grid gap-3 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <h2 className="text-base font-semibold tracking-[-0.02em]">{item.course}</h2>
                  <p className="mt-1 text-sm text-[#6E6E73]">{item.university}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-[#6E6E73]">
                    {item.allIslandMerit && <span className="rounded-full bg-[#F5F5F7] px-2.5 py-1">All-island merit</span>}
                    {item.aptitudeTest && <span className="rounded-full bg-[#F5F5F7] px-2.5 py-1">Aptitude / practical test</span>}
                  </div>
                </div>
                <div className="sm:min-w-[190px] sm:text-right">
                  {cutoff === null ? <><p className="text-sm font-semibold">NQC</p><p className="mt-1 text-xs text-[#6E6E73]">No Qualified Candidates</p></> : <><p className="text-2xl font-semibold tabular-nums">{cutoff.toFixed(4)}</p><p className="mt-1 text-xs text-[#6E6E73]">Published minimum Z-score</p>{hasScore && <p className="mt-2 text-xs font-medium">{Number(zScore) >= cutoff ? "At or above this historical figure" : "Below this historical figure"}</p>}</>}
                </div>
              </article>
            );
          })}
          {results.length === 0 && <p className="py-12 text-center text-sm text-[#6E6E73]">No matching courses. Try another search or clear the Z-score filter.</p>}
        </div>

        <aside className="mt-10 rounded-[20px] bg-[#F5F5F7] p-5 sm:p-6">
          <p className="text-sm font-semibold">Read this before comparing</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#515154]">
            <li>These figures are for the 2025/2026 admission cycle, based on the 2025 A/L examination after re-scrutiny.</li>
            <li>Meeting or exceeding a previous cut-off does not guarantee selection in another year.</li>
            <li>NQC means “No Qualified Candidates”. It is not a score of zero.</li>
            <li>Course-specific subject prerequisites, O/L requirements and aptitude tests must be checked separately.</li>
            <li>This imported dataset is awaiting StackPick's independent cell-by-cell verification and is not yet approved as an official StackPick predictor.</li>
          </ul>
        </aside>

        <footer className="mt-8 space-y-2 text-xs leading-6 text-[#6E6E73]">
          <p>Primary source: <a className="font-semibold text-[#001D39] underline" href="https://www.ugc.ac.lk/downloads/admissions/cutoff_2026/COP_2025_2026-ENGLISH_Final.pdf" target="_blank" rel="noreferrer">University Grants Commission — 2025/2026 minimum Z-scores</a>.</p>
          <p>Dataset attribution: {dataset.attribution} · Licensed under <a className="font-semibold text-[#001D39] underline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>. Values were imported from a third-party transcription and have not yet been independently audited by StackPick.</p>
          <p>Discovery coverage cross-check: <a className="font-semibold text-[#001D39] underline" href="https://sarungal.website/cutoffs/" target="_blank" rel="noreferrer">Sarungal course and cut-off index</a>. Sarungal's estimates are not used here.</p>
        </footer>
      </div>
    </main>
  );
}
