/**
 * Registry of course-specific eligibility rules that have passed independent review.
 *
 * INTENTIONALLY EMPTY for public release.
 * Do not add Uni-Code rules here until:
 * 1. Exact Uni-Code + institution + cycle are confirmed against official sources
 * 2. A/L (and any O/L / aptitude) conditions are fully extracted with page refs
 * 3. A second person has reviewed the record
 * 4. Rights/reuse position for the intended display is cleared
 *
 * See docs/course-eligibility-review-workflow.md and docs/university/phase-progress.md
 */

import type { CourseRule } from "./course-eligibility";

export const verifiedCourseRules: CourseRule[] = [];

export function listSupportedUniCodes(admissionYear: string): string[] {
  return verifiedCourseRules
    .filter((r) => r.admissionYear === admissionYear && (r.review === "verified" || r.review === "published"))
    .map((r) => r.uniCode);
}

export function isCourseEligibilitySupported(uniCode: string, admissionYear: string): boolean {
  return listSupportedUniCodes(admissionYear).includes(uniCode);
}
