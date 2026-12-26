"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

import { checkBasicMinimums, type Answer } from "@/lib/university/sri-lanka/basic-minimums";

export type CourseContext = {
  id: string;
  courseTitle: string;
  institutionName: string;
};

type Props = {
  /** When linked from the course directory — identity only, no course rule */
  courseContext?: CourseContext | null;
};

export default function EligibilityCheck({ courseContext = null }: Props) {
  const [subjects, setSubjects] = useState<Answer>("");
  const [attempts, setAttempts] = useState("");
  const [paper, setPaper] = useState<Answer>("");
  const [previous, setPrevious] = useState<Answer>("");
  const [step, setStep] = useState(0);
  const needsPrevious = paper === "no" && (attempts === "2" || attempts === "3");
  const length = needsPrevious ? 4 : 3;
  const answers = [subjects, attempts, paper, previous];
  const finished = step >= length;
  const reset = () => { setSubjects(""); setAttempts(""); setPaper(""); setPrevious(""); setStep(0); };

  const result = useMemo(() => checkBasicMinimums(subjects, attempts, paper, previous), [subjects, attempts, paper, previous]);

  const setPaperAnswer = (value: Answer) => {
    setPaper(value);
    if (value !== "no") setPrevious("");
  };
  const setAttemptCount = (value: string) => {
    setAttempts(value);
    setPrevious("");
  };

  const choice = <T extends string,>(
    value: T,
    label: string,
    selected: string,
    set: (v: T) => void
  ) => (
    <button
      type="button"
      key={value}
      onClick={() => set(value)}
      aria-pressed={selected === value}
      className={`min-h-11 rounded-xl border px-5 py-2.5 text-sm transition ${
        selected === value
          ? "border-[#0d4c55] bg-[#0d4c55] text-white"
          : "border-[#D2D2D7] bg-white text-[#1D1D1F] hover:border-[#8E8E93]"
      }`}
    >
      {label}
    </button>
  );

  return (
    <section
      id="minimum-check"
      className="edu-card scroll-mt-24"
    >
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
          BASIC ELIGIBILITY CHECK
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">
          Check the published minimum conditions.
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#6E6E73]">
          For UGC admission academic year 2025/2026, based on the 2025 A/L examination. This is a
          guidance check, not an official decision.
        </p>
      </div>

      {courseContext ? (
        <div className="mb-6 rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6E6E73]">
            Linked from course directory
          </p>
          <p className="mt-2 text-sm font-semibold text-[#1D1D1F]">
            {courseContext.courseTitle}
          </p>
          <p className="mt-1 text-sm text-[#6E6E73]">{courseContext.institutionName}</p>
          <p className="mt-3 text-xs leading-5 text-[#6E6E73]">
            StackPick has <strong className="font-semibold text-[#1D1D1F]">no verified course-specific rule</strong>{" "}
            for this listing yet. The questions below only cover general UGC minimum conditions. They
            do not check subjects required for this programme, aptitude tests, or district cut-offs.
          </p>
          <Link
            href={`/university/sri-lanka/courses/${courseContext.id}`}
            className="mt-3 inline-flex text-xs font-semibold text-[#001D39] hover:underline"
          >
            Back to course details →
          </Link>
        </div>
      ) : null}

      <div className="grid gap-6">
        <div><p className="edu-muted text-sm font-semibold" aria-live="polite">{finished ? "Review complete" : `Question ${step + 1} of ${length}`}</p><progress aria-label="Basic minimum check progress" value={Math.min(step, length)} max={length} className="mt-2 h-2 w-full accent-[#0d4c55]"/></div>
        {step === 0 && <fieldset>
          <legend className="mb-3 text-sm font-semibold">
            Did you obtain at least an S grade in all three approved A/L subjects in one sitting?
          </legend>
          <div className="flex flex-wrap gap-2">
            {choice("yes", "Yes", subjects, setSubjects)}
            {choice("no", "No", subjects, setSubjects)}
            {choice("unsure", "Not sure", subjects, setSubjects)}
          </div>
        </fieldset>}
        {step === 1 && <fieldset>
          <legend className="mb-3 text-sm font-semibold">
            How many times have you sat the A/L examination?
          </legend>
          <div className="flex flex-wrap gap-2">
            {["1", "2", "3", "4"].map((v) =>
              choice(v, v === "4" ? "4 or more" : v, attempts, setAttemptCount)
            )}
          </div>
        </fieldset>}
        {step === 2 && <fieldset>
          <legend className="mb-3 text-sm font-semibold">
            Did you obtain at least 30% for the Common General Paper?
          </legend>
          <div className="flex flex-wrap gap-2">
            {choice("yes", "Yes", paper, setPaperAnswer)}
            {choice("no", "No", paper, setPaperAnswer)}
            {choice("unsure", "Not sure", paper, setPaperAnswer)}
          </div>
        </fieldset>}
        {step === 3 && needsPrevious && (
          <fieldset className="rounded-2xl bg-[#F5F5F7] p-4">
            <legend className="mb-3 text-sm font-semibold">
              Did you obtain 30% or more in a previous A/L attempt within the three permitted attempts?
            </legend>
            <div className="flex flex-wrap gap-2">
              {choice("yes", "Yes", previous, setPrevious)}
              {choice("no", "No", previous, setPrevious)}
              {choice("unsure", "Not sure", previous, setPrevious)}
            </div>
          </fieldset>
        )}
        {finished && result && (
          <div aria-live="polite" className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6E6E73]">
              YOUR CHECK · NOT AN OFFICIAL DECISION
            </p>
            <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em]">{result.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#6E6E73]">{result.body}</p>
            {courseContext ? (
              <p className="mt-3 text-xs leading-5 text-[#6E6E73]">
                Reminder: this result is not specific to {courseContext.courseTitle} at{" "}
                {courseContext.institutionName}.
              </p>
            ) : null}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {step > 0 && <button type="button" className="edu-secondary" onClick={() => setStep(n => Math.max(0, n - 1))}>Back</button>}
          {!finished && <button type="button" className="edu-primary" disabled={!answers[step]} onClick={() => setStep(n => n + 1)}>{step + 1 === length ? "See basic result" : "Continue"}</button>}
          {finished && <Link href="/university/sri-lanka/courses" className="edu-primary">Browse degree options</Link>}
          <button type="button" className="edu-secondary" onClick={reset}>Start over</button>
        </div>
        <p className="text-xs leading-5 text-[#6E6E73]">
          Your answers are processed in this browser and are not submitted to StackPick. Sources:{" "}
          <a
            className="font-medium text-[#001D39] underline"
            href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf"
            target="_blank"
            rel="noreferrer"
          >
            UGC 2025/2026 handbook (printed page 9)
          </a>{" "}
          and{" "}
          <a
            className="font-medium text-[#001D39] underline"
            href="https://www.ugc.ac.lk/downloads/admissions/paperAdvertisement/year2026/EnglishAd-2.pdf"
            target="_blank"
            rel="noreferrer"
          >
            UGC admission notice
          </a>
          .
        </p>
      </div>
    </section>
  );
}
