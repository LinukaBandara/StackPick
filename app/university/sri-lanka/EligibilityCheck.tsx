"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

import { checkBasicMinimums, type Answer } from "@/lib/university/sri-lanka/basic-minimums";

import { CHECKER_COPY, LOCALIZED_RESULTS, type CheckerLanguage } from "@/lib/university/sri-lanka/checker-language";

export type CourseContext = {
  id: string;
  courseTitle: string;
  institutionName: string;
};

type Props = {
  /** When linked from the course directory — identity only, no course rule */
  courseContext?: CourseContext | null;
  initialLanguage?: CheckerLanguage;
};

export default function EligibilityCheck({ courseContext = null, initialLanguage = "en" }: Props) {
  const [language, setLanguage] = useState<CheckerLanguage>(initialLanguage);
  const t = CHECKER_COPY[language];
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

  const resultCopy = result && (language === "en" ? result : LOCALIZED_RESULTS[language][result.id]);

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
      lang={language}
      className="edu-card scroll-mt-24"
    >
      <div className="mb-7">
        <label className="mb-4 block text-sm font-semibold">{t.language}<select aria-label={t.language} className="edu-input mt-2 max-w-[220px]" value={language} onChange={e => setLanguage(e.target.value as CheckerLanguage)}><option value="en" lang="en">English</option><option value="si" lang="si">සිංහල</option><option value="ta" lang="ta">தமிழ்</option></select></label>
        {t.preview && <p className="mb-4 rounded-lg border border-[#d6e0dc] bg-[#f7f8f5] p-3 text-xs leading-6">{t.preview}</p>}
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">
          {t.label}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">
          {t.heading}
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#6E6E73]">
          {t.introduction}
        </p>
      </div>

      {courseContext ? (
        <div className="mb-6 rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6E6E73]">
            {t.linked}
          </p>
          <p className="mt-2 text-sm font-semibold text-[#1D1D1F]">
            {courseContext.courseTitle}
          </p>
          <p className="mt-1 text-sm text-[#6E6E73]">{courseContext.institutionName}</p>
          <p className="mt-3 text-xs leading-5 text-[#6E6E73]">
            {t.linkedWarning}
          </p>
          <Link
            href={`/university/sri-lanka/courses/${courseContext.id}`}
            className="mt-3 inline-flex text-xs font-semibold text-[#001D39] hover:underline"
          >
            {t.backToCourse}
          </Link>
        </div>
      ) : null}

      <div className="grid gap-6">
        <div><p className="edu-muted text-sm font-semibold" aria-live="polite">{finished ? t.complete : `${t.question} ${step + 1} ${t.of} ${length}`}</p><progress aria-label={t.progress} value={Math.min(step, length)} max={length} className="mt-2 h-2 w-full accent-[#0d4c55]"/></div>
        {step === 0 && <fieldset>
          <legend className="mb-3 text-sm font-semibold">
            {t.subjects}
          </legend>
          <div className="flex flex-wrap gap-2">
            {choice("yes", t.yes, subjects, setSubjects)}
            {choice("no", t.no, subjects, setSubjects)}
            {choice("unsure", t.unsure, subjects, setSubjects)}
          </div>
        </fieldset>}
        {step === 1 && <fieldset>
          <legend className="mb-3 text-sm font-semibold">
            {t.attempts}
          </legend>
          <div className="flex flex-wrap gap-2">
            {["1", "2", "3", "4"].map((v) =>
              choice(v, v === "4" ? t.four : v, attempts, setAttemptCount)
            )}
          </div>
        </fieldset>}
        {step === 2 && <fieldset>
          <legend className="mb-3 text-sm font-semibold">
            {t.paper}
          </legend>
          <div className="flex flex-wrap gap-2">
            {choice("yes", t.yes, paper, setPaperAnswer)}
            {choice("no", t.no, paper, setPaperAnswer)}
            {choice("unsure", t.unsure, paper, setPaperAnswer)}
          </div>
        </fieldset>}
        {step === 3 && needsPrevious && (
          <fieldset className="rounded-2xl bg-[#F5F5F7] p-4">
            <legend className="mb-3 text-sm font-semibold">
              {t.previous}
            </legend>
            <div className="flex flex-wrap gap-2">
              {choice("yes", t.yes, previous, setPrevious)}
              {choice("no", t.no, previous, setPrevious)}
              {choice("unsure", t.unsure, previous, setPrevious)}
            </div>
          </fieldset>
        )}
        {finished && resultCopy && (
          <div aria-live="polite" className="rounded-2xl border border-[#D2D2D7] bg-[#F5F5F7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6E6E73]">
              {t.result}
            </p>
            <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em]">{resultCopy.title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#6E6E73]">{resultCopy.body}</p>
            {courseContext ? (
              <p className="mt-3 text-xs leading-5 text-[#6E6E73]">
                {t.courseReminder}
              </p>
            ) : null}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {step > 0 && <button type="button" className="edu-secondary" onClick={() => setStep(n => Math.max(0, n - 1))}>{t.back}</button>}
          {!finished && <button type="button" className="edu-primary" disabled={!answers[step]} onClick={() => setStep(n => n + 1)}>{step + 1 === length ? t.seeResult : t.next}</button>}
          {finished && <Link href="/university/sri-lanka/courses" className="edu-primary">{t.browse}</Link>}
          <button type="button" className="edu-secondary" onClick={reset}>{t.reset}</button>
        </div>
        <p className="text-xs leading-5 text-[#6E6E73]">
          {t.sources}{" "}
          <a
            className="font-medium text-[#001D39] underline"
            href="https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf"
            target="_blank"
            rel="noreferrer"
          >
            {t.handbook}
          </a>{" "}
          {t.and}{" "}
          <a
            className="font-medium text-[#001D39] underline"
            href="https://www.ugc.ac.lk/downloads/admissions/paperAdvertisement/year2026/EnglishAd-2.pdf"
            target="_blank"
            rel="noreferrer"
          >
            {t.notice}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
