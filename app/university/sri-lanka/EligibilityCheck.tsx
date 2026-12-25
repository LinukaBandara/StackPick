"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

type Answer = "yes" | "no" | "unsure" | "";
type CheckResult = { title: string; body: string; tone: "neutral" | "caution" };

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

  const result = useMemo<CheckResult | null>(() => {
    if (!subjects || !attempts || !paper) return null;
    if (paper === "no" && (attempts === "2" || attempts === "3") && !previous) return null;

    if (Number(attempts) > 3) {
      return {
        title: "The attempt limit needs official clarification",
        body: "The 2025/2026 UGC rules specify a maximum of three attempts for the minimum admission condition. This checker cannot determine exceptional or corrected examination records. Contact the UGC before relying on this result.",
        tone: "caution",
      };
    }

    if (subjects === "no") {
      return {
        title: "The three-subject minimum is not met based on your answers",
        body: "The current UGC handbook requires at least S grades in all three approved subjects in one sitting. Check the official examination eligibility status and the rules for your examination year.",
        tone: "caution",
      };
    }

    if (subjects === "unsure" || paper === "unsure" || previous === "unsure") {
      return {
        title: "More information is needed",
        body: "Check your official Department of Examinations results and the current UGC admission notice. StackPick cannot verify your examination record.",
        tone: "neutral",
      };
    }

    if (paper === "yes") {
      return {
        title: "Your answers meet these basic minimum conditions",
        body: "You report three approved subject passes in one sitting, within three attempts, and at least 30% for the Common General Paper. This is not an official eligibility confirmation, course eligibility check or university selection result.",
        tone: "neutral",
      };
    }

    if (Number(attempts) === 1) {
      return {
        title: "The Common General Paper condition is not met for this admission cycle",
        body: "The UGC says a candidate without 30% cannot register for a course selected in the current academic year. The previous-attempt provision cannot apply if this was your first attempt. A qualifying result in a next available year within the permitted attempts may allow registration in a future academic year after selection.",
        tone: "caution",
      };
    }

    if (previous === "yes") {
      return {
        title: "A previous qualifying Common General Paper result may be considered",
        body: "The UGC permits a 30% result from a previous attempt within the three-attempt limit to be considered. Confirm that the result and attempt history meet the UGC's requirements. This does not confirm course eligibility or selection.",
        tone: "neutral",
      };
    }

    if (previous === "no") {
      return {
        title: "The Common General Paper condition is not currently met",
        body: "The UGC says a candidate without a qualifying 30% result cannot register for a course selected in the current academic year. The candidate must obtain at least 30% in a next available year within the permitted three attempts to be eligible for registration in a future academic year after selection.",
        tone: "caution",
      };
    }

    return null;
  }, [subjects, attempts, paper, previous]);

  const setPaperAnswer = (value: Answer) => {
    setPaper(value);
    if (value !== "no") setPrevious("");
  };
  const setAttemptCount = (value: string) => {
    setAttempts(value);
    if (value !== "2" && value !== "3") setPrevious("");
  };

  const choice = <T extends string,>(
    value: T,
    label: string,
    selected: string,
    set: (v: T) => void
  ) => (
    <button
      type="button"
      onClick={() => set(value)}
      aria-pressed={selected === value}
      className={`rounded-full border px-5 py-2.5 text-sm transition ${
        selected === value
          ? "border-[#001D39] bg-[#001D39] text-white"
          : "border-[#D2D2D7] bg-white text-[#1D1D1F] hover:border-[#8E8E93]"
      }`}
    >
      {label}
    </button>
  );

  return (
    <section
      id="minimum-check"
      className="scroll-mt-24 rounded-[24px] border border-[#D2D2D7] bg-white p-5 sm:p-7"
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
        <fieldset>
          <legend className="mb-3 text-sm font-semibold">
            Did you obtain at least an S grade in all three approved A/L subjects in one sitting?
          </legend>
          <div className="flex flex-wrap gap-2">
            {choice("yes", "Yes", subjects, setSubjects)}
            {choice("no", "No", subjects, setSubjects)}
            {choice("unsure", "Not sure", subjects, setSubjects)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-sm font-semibold">
            How many times have you sat the A/L examination?
          </legend>
          <div className="flex flex-wrap gap-2">
            {["1", "2", "3", "4"].map((v) =>
              choice(v, v === "4" ? "4 or more" : v, attempts, setAttemptCount)
            )}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-sm font-semibold">
            Did you obtain at least 30% for the Common General Paper?
          </legend>
          <div className="flex flex-wrap gap-2">
            {choice("yes", "Yes", paper, setPaperAnswer)}
            {choice("no", "No", paper, setPaperAnswer)}
            {choice("unsure", "Not sure", paper, setPaperAnswer)}
          </div>
        </fieldset>
        {paper === "no" && (attempts === "2" || attempts === "3") && (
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
        {result && (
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
