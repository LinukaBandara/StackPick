/**
 * Provisional / draft course eligibility rules.
 *
 * NEVER imported by the public eligibility engine or any UI that returns
 * meets_requirements / does_not_meet for a named Uni-Code.
 *
 * Purpose: hold extracted handbook text while second-person review and rights
 * clearance are in progress. Move a rule to verified-course-rules.ts only after
 * the checklist in docs/university/course-eligibility-engine.md is complete.
 */

import type { CourseRule } from "./course-eligibility";

/** Intentionally empty until extractions are recorded as drafts. */
export const draftCourseRules: CourseRule[] = [];
