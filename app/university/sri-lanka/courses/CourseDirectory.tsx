"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import SaveCourse from "@/components/university/SaveCourse";
import type { CourseIdentity } from "@/lib/university/sri-lanka/course-identity";

type Props = {
  courses: CourseIdentity[];
  institutions: string[];
  evidence: Record<string,{review:"verified"|"partial";duration?:string;qualification?:string;faculty?:string;url?:string}>;
};

const PAGE_SIZE = 20;

export default function CourseDirectory({ courses, institutions, evidence }: Props) {
  const [query, setQuery] = useState("");
  const [institution, setInstitution] = useState("all");
  const [aptitudeOnly, setAptitudeOnly] = useState(false);
  const [allIslandMeritOnly, setAllIslandMeritOnly] = useState(false);
  const [evidenceFilter,setEvidenceFilter] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((c) => {
      if (evidenceFilter !== "all" && (evidenceFilter === "sourced" ? !evidence[c.id] : evidenceFilter === "verified" ? evidence[c.id]?.review !== "verified" : Boolean(evidence[c.id]))) return false;
      if (institution !== "all" && c.institutionName !== institution) return false;
      if (aptitudeOnly && !c.aptitudeTest) return false;
      if (allIslandMeritOnly && !c.allIslandMerit) return false;
      if (!q) return true;
      return (
        c.courseTitle.toLowerCase().includes(q) ||
        c.institutionName.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        [evidence[c.id]?.qualification,evidence[c.id]?.faculty].some(v=>v?.toLowerCase().includes(q))
      );
    });
  }, [courses, query, institution, aptitudeOnly, allIslandMeritOnly, evidenceFilter, evidence]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const hasActiveFilters = query.trim() !== "" || institution !== "all" || aptitudeOnly || allIslandMeritOnly || evidenceFilter !== "all";

  const clearFilters = () => {
    setQuery("");
    setInstitution("all");
    setAptitudeOnly(false);
    setAllIslandMeritOnly(false);
    setEvidenceFilter("all");
    setPage(1);
  };

  const onQueryChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  const onInstitutionChange = (value: string) => {
    setInstitution(value);
    setPage(1);
  };

  const onAptitudeChange = (checked: boolean) => {
    setAptitudeOnly(checked);
    setPage(1);
  };

  const onAllIslandMeritChange = (checked: boolean) => {
    setAllIslandMeritOnly(checked);
    setPage(1);
  };

  return (
    <div>
      <div className="rounded-[22px] border border-[#D2D2D7] bg-white p-4 sm:p-5">
        <label
          htmlFor="course-search"
          className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]"
        >
          Search courses
        </label>
        <input
          id="course-search"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Course title, institution, or directory id"
          className="mt-3 w-full rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] px-4 py-3 text-base text-[#1D1D1F] outline-none ring-[#001D39] placeholder:text-[#86868B] focus:ring-2"
          autoComplete="off"
        />
        <div className="mt-4 flex flex-wrap gap-3 sm:items-center">
          <div className="min-w-0 basis-full flex-1 sm:min-w-[200px]">
            <label htmlFor="institution-filter" className="sr-only">
              Filter by institution
            </label>
            <select
              id="institution-filter"
              value={institution}
              onChange={(e) => onInstitutionChange(e.target.value)}
              className="w-full rounded-2xl border border-[#D2D2D7] bg-white px-4 py-3 text-sm text-[#1D1D1F] outline-none ring-[#001D39] focus:ring-2 focus-visible:ring-2"
            >
              <option value="all">All institutions ({institutions.length})</option>
              {institutions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <div className="min-w-0 basis-full flex-1 sm:min-w-[200px]"><label htmlFor="evidence-filter" className="sr-only">Programme evidence</label><select id="evidence-filter" className="edu-input" value={evidenceFilter} onChange={e=>{setEvidenceFilter(e.target.value);setPage(1);}}><option value="all">All evidence states</option><option value="sourced">Sourced programme fields</option><option value="verified">Verified field records</option><option value="missing">Name listings without sourced fields</option></select></div>
          <label title="Filters rows flagged in the imported source table. Confirm current requirements in the official UGC handbook." className="inline-flex items-center gap-2 rounded-2xl border border-[#D2D2D7] px-4 py-3 text-sm text-[#1D1D1F]">
            <input
              type="checkbox"
              checked={aptitudeOnly}
              onChange={(e) => onAptitudeChange(e.target.checked)}
              className="h-4 w-4 rounded border-[#D2D2D7]"
            />
            Aptitude / practical flag only
          </label>
          <label title="Filters rows flagged for all-island merit in the imported source table. Confirm current selection rules in the official UGC handbook." className="inline-flex items-center gap-2 rounded-2xl border border-[#D2D2D7] px-4 py-3 text-sm text-[#1D1D1F]">
            <input
              type="checkbox"
              checked={allIslandMeritOnly}
              onChange={(e) => onAllIslandMeritChange(e.target.checked)}
              className="h-4 w-4 rounded border-[#D2D2D7]"
            />
            All-island merit flag only
          </label>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-2xl border border-[#D2D2D7] px-4 py-3 text-sm font-semibold text-[#001D39] hover:bg-[#F5F5F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001D39]"
            >
              Clear filters
            </button>
          ) : null}
        </div>
        <p className="mt-3 text-xs leading-5 text-[#6E6E73]" aria-live="polite">
          Showing {pageRows.length} of {filtered.length} matching pairs
          {filtered.length !== courses.length ? ` (from ${courses.length} total)` : ""}. Page{" "}
          {currentPage} of {totalPages}. No cut-offs or course rules.
        </p>
      </div>

      <ul className="mt-6 space-y-3">
        {pageRows.map((course) => (
          <li key={course.id} className="rounded-[20px] border border-[#D2D2D7] bg-white p-4 sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold tracking-[-0.03em] text-[#1D1D1F]">
                  {course.courseTitle}
                </h2>
                <p className="mt-1 text-sm text-[#6E6E73]">{course.institutionName}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {course.aptitudeTest ? (
                  <span
                    className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-[11px] font-semibold text-[#6E6E73]"
                    title="This programme may require an aptitude or practical test in addition to A/L results. Confirm on the official UGC or university notice."
                  >
                    May need aptitude test
                  </span>
                ) : null}
                {course.allIslandMerit ? (
                  <span
                    className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-[11px] font-semibold text-[#6E6E73]"
                    title="Listed with an all-island merit pathway in the source table. Confirm selection rules in the official handbook."
                  >
                    All-island merit flag
                  </span>
                ) : null}
                <span
                  className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-[11px] font-semibold text-[#6E6E73]"
                  title="Directory entry from UGC table names only. Uni-Code mapping and course rules are not verified here."
                >
                  {evidence[course.id] ? (evidence[course.id].review==="verified"?"Sourced fields reviewed":"Partial sourced fields") : "Name listing only"}
                </span>
              </div>
            </div>
            <p className="mt-3 text-xs leading-5 text-[#86868B]">
              Cycle {course.admissionAcademicYear} (A/L {course.examinationYear}). No district cut-off
              or course-specific eligibility decision is shown here.
            </p>
            {evidence[course.id] && <div className="mt-3 rounded-xl border border-[#d6e0dc] p-3 text-sm"><dl className="grid gap-2 sm:grid-cols-2">{evidence[course.id].qualification&&<div><dt className="edu-muted">Qualification</dt><dd className="font-medium">{evidence[course.id].qualification}</dd></div>}{evidence[course.id].duration&&<div><dt className="edu-muted">Duration</dt><dd className="font-medium">{evidence[course.id].duration}</dd></div>}</dl>{evidence[course.id].url&&<a className="mt-2 inline-block underline" href={evidence[course.id].url}>Official programme page</a>}<p className="edu-muted mt-2 text-xs">Field evidence only; Uni-Code and eligibility are not verified.</p></div>}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <SaveCourse id={course.id}/>
              <Link
                href={`/university/sri-lanka/courses/${course.id}`}
                className="inline-flex rounded-full bg-[#001D39] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00305a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001D39]"
              >
                View course details
              </Link>
              <Link
                href={`/university/sri-lanka?course=${encodeURIComponent(course.id)}#minimum-check`}
                className="inline-flex rounded-full border border-[#D2D2D7] px-4 py-2 text-xs font-semibold text-[#001D39] hover:bg-[#F5F5F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001D39]"
              >
                Check basic minimums
              </Link>
            </div>
          </li>
        ))}
        {filtered.length === 0 ? (
          <li className="rounded-[20px] border border-dashed border-[#D2D2D7] p-8 text-center text-sm text-[#6E6E73]">
            No courses match this search. Try a shorter title, clear the institution filter, or{" "}
            <button
              type="button"
              onClick={clearFilters}
              className="font-semibold text-[#001D39] underline"
            >
              clear all filters
            </button>
            .
          </li>
        ) : null}
      </ul>

      {filtered.length > PAGE_SIZE ? (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-full border border-[#D2D2D7] px-4 py-2 text-sm font-semibold text-[#001D39] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001D39]"
          >
            Previous
          </button>
          <p className="text-xs text-[#6E6E73]">
            Page {currentPage} of {totalPages}
          </p>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded-full border border-[#D2D2D7] px-4 py-2 text-sm font-semibold text-[#001D39] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001D39]"
          >
            Next
          </button>
        </div>
      ) : null}
    </div>
  );
}
