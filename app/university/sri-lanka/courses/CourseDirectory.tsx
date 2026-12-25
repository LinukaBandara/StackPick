"use client";

import { useMemo, useState } from "react";
import type { CourseIdentity } from "@/lib/university/sri-lanka/course-identity";
import { COURSE_IDENTITY_STATUS_LABEL } from "@/lib/university/sri-lanka/course-identity";

type Props = {
  courses: CourseIdentity[];
  institutions: string[];
};

export default function CourseDirectory({ courses, institutions }: Props) {
  const [query, setQuery] = useState("");
  const [institution, setInstitution] = useState("all");
  const [aptitudeOnly, setAptitudeOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((c) => {
      if (institution !== "all" && c.institutionName !== institution) return false;
      if (aptitudeOnly && !c.aptitudeTest) return false;
      if (!q) return true;
      return (
        c.courseTitle.toLowerCase().includes(q) ||
        c.institutionName.toLowerCase().includes(q)
      );
    });
  }, [courses, query, institution, aptitudeOnly]);

  return (
    <div>
      <div className="rounded-[22px] border border-[#D2D2D7] bg-white p-4 sm:p-5">
        <label htmlFor="course-search" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
          Search courses
        </label>
        <input
          id="course-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Course title or institution"
          className="mt-3 w-full rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] px-4 py-3 text-base text-[#1D1D1F] outline-none ring-[#001D39] placeholder:text-[#86868B] focus:ring-2"
          autoComplete="off"
        />
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <label htmlFor="institution-filter" className="sr-only">
              Filter by institution
            </label>
            <select
              id="institution-filter"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              className="w-full rounded-2xl border border-[#D2D2D7] bg-white px-4 py-3 text-sm text-[#1D1D1F] outline-none ring-[#001D39] focus:ring-2"
            >
              <option value="all">All institutions ({institutions.length})</option>
              {institutions.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <label className="inline-flex items-center gap-2 rounded-2xl border border-[#D2D2D7] px-4 py-3 text-sm text-[#1D1D1F]">
            <input
              type="checkbox"
              checked={aptitudeOnly}
              onChange={(e) => setAptitudeOnly(e.target.checked)}
              className="h-4 w-4 rounded border-[#D2D2D7]"
            />
            Aptitude / practical test flagged
          </label>
        </div>
        <p className="mt-3 text-xs leading-5 text-[#6E6E73]">
          Showing {filtered.length} of {courses.length} course–institution pairs · {COURSE_IDENTITY_STATUS_LABEL}
        </p>
      </div>

      <ul className="mt-6 space-y-3" aria-live="polite">
        {filtered.map((course) => (
          <li
            key={course.id}
            className="rounded-[20px] border border-[#D2D2D7] bg-white p-4 sm:p-5"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold tracking-[-0.03em] text-[#1D1D1F]">
                  {course.courseTitle}
                </h2>
                <p className="mt-1 text-sm text-[#6E6E73]">{course.institutionName}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {course.aptitudeTest ? (
                  <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-[11px] font-semibold text-[#6E6E73]">
                    Aptitude / practical test
                  </span>
                ) : null}
                {course.allIslandMerit ? (
                  <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-[11px] font-semibold text-[#6E6E73]">
                    All-island merit flag
                  </span>
                ) : null}
                <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-[11px] font-semibold text-[#6E6E73]">
                  Identity only
                </span>
              </div>
            </div>
            <p className="mt-3 text-xs leading-5 text-[#86868B]">
              Cycle {course.admissionAcademicYear} (A/L {course.examinationYear}). No district cut-off or
              eligibility decision is shown here.
            </p>
          </li>
        ))}
        {filtered.length === 0 ? (
          <li className="rounded-[20px] border border-dashed border-[#D2D2D7] p-8 text-center text-sm text-[#6E6E73]">
            No courses match this search. Try a shorter title or clear the institution filter.
          </li>
        ) : null}
      </ul>
    </div>
  );
}
