/**
 * DRAFT course rules only — never imported into the public eligibility path.
 *
 * Purpose: hold in-progress extractions while humans complete Uni-Code mapping,
 * page references, and second-person review. The evaluator must only consume
 * `verifiedCourseRules`.
 *
 * Do not set review to "verified" or "published" in this file.
 */

import type { CourseRule } from "./course-eligibility";

export type DraftCourseRule = CourseRule & {
  review: "provisional" | "needs_review";
  extractionNotes: string;
  extractedBy?: string;
  extractedAt?: string;
  pendingChecks: string[];
};

/**
 * Empty on purpose until a human fills a real draft from the official handbook
 * with exact Uni-Code + page references. Example shape (comment only):
 *
 * {
 *   uniCode: "00XX",
 *   officialCourseTitle: "…",
 *   institutionName: "…",
 *   admissionYear: "2025/2026",
 *   examinationYear: 2025,
 *   sourceId: "ugc-handbook-2025-2026",
 *   sourceUrl: "https://www.ugc.ac.lk/downloads/admissions/Handbook_2025_26/student_handbook_english.pdf",
 *   sourcePage: 0, // replace with real printed/PDF page after reading the handbook
 *   review: "needs_review",
 *   subjectRules: [],
 *   additionalRequirements: "unknown",
 *   extractionNotes: "Skeleton only — subjects not yet transcribed from handbook.",
 *   pendingChecks: ["Confirm Uni-Code on handbook Uni-Code list", "Transcribe A/L subjects", "O/L and aptitude"],
 * }
 */
export const draftCourseRules: DraftCourseRule[] = [];

export function assertNoDraftsLeakIntoVerified(
  verified: CourseRule[],
  drafts: DraftCourseRule[] = draftCourseRules
): void {
  const verifiedCodes = new Set(verified.map((r) => `${r.admissionYear}::${r.uniCode}`));
  for (const d of drafts) {
    if (d.review === "verified" || d.review === "published") {
      throw new Error(`Draft rule ${d.uniCode} must not be marked verified/published in draft registry`);
    }
    if (verifiedCodes.has(`${d.admissionYear}::${d.uniCode}`)) {
      throw new Error(`Draft rule ${d.uniCode} unexpectedly present in verified registry`);
    }
  }
}
