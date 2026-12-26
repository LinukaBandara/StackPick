export type Answer = "yes" | "no" | "unsure" | "";
export type CheckResultId = "attempt-limit" | "subjects-not-met" | "unknown" | "met" | "paper-first" | "paper-previous" | "paper-not-met";
export type CheckResult = { id: CheckResultId; title: string; body: string; tone: "neutral" | "caution" };

export function checkBasicMinimums(subjects: Answer, attempts: string, paper: Answer, previous: Answer): CheckResult | null {
  if (!["1", "2", "3", "4"].includes(attempts)) return null;
    if (!subjects || !attempts || !paper) return null;
    if (paper === "no" && (attempts === "2" || attempts === "3") && !previous) return null;

    if (Number(attempts) > 3) {
      return {
        id: "attempt-limit",
        title: "The attempt limit needs official clarification",
        body: "The 2025/2026 UGC rules specify a maximum of three attempts for the minimum admission condition. This checker cannot determine exceptional or corrected examination records. Contact the UGC before relying on this result.",
        tone: "caution",
      };
    }

    if (subjects === "no") {
      return {
        id: "subjects-not-met",
        title: "The three-subject minimum is not met based on your answers",
        body: "The current UGC handbook requires at least S grades in all three approved subjects in one sitting. Check the official examination eligibility status and the rules for your examination year.",
        tone: "caution",
      };
    }

    if (subjects === "unsure" || paper === "unsure" || (paper === "no" && (attempts === "2" || attempts === "3") && previous === "unsure")) {
      return {
        id: "unknown",
        title: "More information is needed",
        body: "Check your official Department of Examinations results and the current UGC admission notice. StackPick cannot verify your examination record.",
        tone: "neutral",
      };
    }

    if (paper === "yes") {
      return {
        id: "met",
        title: "Your answers meet these basic minimum conditions",
        body: "You report three approved subject passes in one sitting, within three attempts, and at least 30% for the Common General Paper. This is not an official eligibility confirmation, course eligibility check or university selection result.",
        tone: "neutral",
      };
    }

    if (Number(attempts) === 1) {
      return {
        id: "paper-first",
        title: "The Common General Paper condition is not met for this admission cycle",
        body: "The UGC says a candidate without 30% cannot register for a course selected in the current academic year. The previous-attempt provision cannot apply if this was your first attempt. A qualifying result in a next available year within the permitted attempts may allow registration in a future academic year after selection.",
        tone: "caution",
      };
    }

    if (previous === "yes") {
      return {
        id: "paper-previous",
        title: "A previous qualifying Common General Paper result may be considered",
        body: "The UGC permits a 30% result from a previous attempt within the three-attempt limit to be considered. Confirm that the result and attempt history meet the UGC's requirements. This does not confirm course eligibility or selection.",
        tone: "neutral",
      };
    }

    if (previous === "no") {
      return {
        id: "paper-not-met",
        title: "The Common General Paper condition is not currently met",
        body: "The UGC says a candidate without a qualifying 30% result cannot register for a course selected in the current academic year. The candidate must obtain at least 30% in a next available year within the permitted three attempts to be eligible for registration in a future academic year after selection.",
        tone: "caution",
      };
    }

    return null;
}
