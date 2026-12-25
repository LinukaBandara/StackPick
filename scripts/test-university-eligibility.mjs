import assert from "node:assert/strict";
import {
  evaluateCourse,
  evaluateCourseDetailed,
  findVerifiedCourseRule,
} from "../lib/university/sri-lanka/course-eligibility.ts";
import { verifiedCourseRules } from "../lib/university/sri-lanka/verified-course-rules.ts";

// Synthetic rules only — NOT an actual UGC course.
const baseRule = {
  uniCode: "TEST001",
  officialCourseTitle: "Synthetic Test Course",
  institutionName: "Test University",
  admissionYear: "2025/2026",
  examinationYear: 2025,
  sourceId: "fixture",
  sourceUrl: "https://example.invalid/fixture",
  sourcePage: 1,
  review: "verified",
  additionalRequirements: "none",
  subjectRules: [
    {
      label: "Physics at C or above",
      subjects: ["Physics"],
      count: 1,
      minimumGrade: "C",
    },
  ],
};

const eligibleApplicant = {
  admissionYear: "2025/2026",
  grades: { Physics: "B" },
  generalMinimum: "eligible",
};

// Legacy Decision mapping
assert.equal(evaluateCourse(eligibleApplicant, baseRule), "eligible");
assert.equal(
  evaluateCourse({ ...eligibleApplicant, grades: { Physics: "S" } }, baseRule),
  "ineligible"
);
assert.equal(
  evaluateCourse({ ...eligibleApplicant, grades: {} }, baseRule),
  "insufficient_evidence"
);
assert.equal(
  evaluateCourse(eligibleApplicant, { ...baseRule, review: "provisional" }),
  "insufficient_evidence"
);
assert.equal(
  evaluateCourse(eligibleApplicant, { ...baseRule, admissionYear: "2024/2025" }),
  "insufficient_evidence"
);
assert.equal(
  evaluateCourse(eligibleApplicant, { ...baseRule, additionalRequirements: "present" }),
  "insufficient_evidence"
);
assert.equal(
  evaluateCourse({ ...eligibleApplicant, generalMinimum: "ineligible" }, baseRule),
  "ineligible"
);
assert.equal(evaluateCourse(eligibleApplicant, undefined), "insufficient_evidence");

// Detailed outcomes
const pass = evaluateCourseDetailed(eligibleApplicant, baseRule);
assert.equal(pass.outcome, "meets_requirements");
assert.equal(pass.doesNotGuaranteeAdmission, true);
assert.ok(pass.summary.toLowerCase().includes("does not guarantee"));

const failGrade = evaluateCourseDetailed(
  { ...eligibleApplicant, grades: { Physics: "S" } },
  baseRule
);
assert.equal(failGrade.outcome, "does_not_meet");
assert.ok(failGrade.reasons.some((r) => r.code === "subject_group_failed"));

const missingGrade = evaluateCourseDetailed(
  { ...eligibleApplicant, grades: {} },
  baseRule
);
assert.equal(missingGrade.outcome, "more_information_needed");
assert.ok(missingGrade.reasons.some((r) => r.code === "subject_group_incomplete"));

const provisional = evaluateCourseDetailed(eligibleApplicant, {
  ...baseRule,
  review: "provisional",
});
assert.equal(provisional.outcome, "not_yet_supported");

const noRule = evaluateCourseDetailed(eligibleApplicant, undefined);
assert.equal(noRule.outcome, "not_yet_supported");
assert.ok(noRule.reasons.some((r) => r.code === "rule_missing"));

const yearMismatch = evaluateCourseDetailed(
  { ...eligibleApplicant, admissionYear: "2026/2027" },
  baseRule
);
assert.equal(yearMismatch.outcome, "not_yet_supported");

const additionalUnknown = evaluateCourseDetailed(eligibleApplicant, {
  ...baseRule,
  additionalRequirements: "unknown",
});
assert.equal(additionalUnknown.outcome, "not_yet_supported");

// any_of group: need 2 of 3
const anyOfRule = {
  ...baseRule,
  subjectRules: [
    {
      label: "Two from Physics, Chemistry, Combined Mathematics",
      subjects: ["Physics", "Chemistry", "Combined Mathematics"],
      count: 2,
      minimumGrade: "S",
    },
  ],
};
assert.equal(
  evaluateCourseDetailed(
    {
      ...eligibleApplicant,
      grades: { Physics: "S", Chemistry: "C" },
    },
    anyOfRule
  ).outcome,
  "meets_requirements"
);
assert.equal(
  evaluateCourseDetailed(
    {
      ...eligibleApplicant,
      grades: { Physics: "S" },
    },
    anyOfRule
  ).outcome,
  "more_information_needed"
);
assert.equal(
  evaluateCourseDetailed(
    {
      ...eligibleApplicant,
      grades: { Physics: "F", Chemistry: "F", "Combined Mathematics": "F" },
    },
    anyOfRule
  ).outcome,
  "does_not_meet"
);

// Boundary: minimum grade exact match
assert.equal(
  evaluateCourseDetailed(
    { ...eligibleApplicant, grades: { Physics: "C" } },
    baseRule
  ).outcome,
  "meets_requirements"
);

// Incomplete source page
assert.equal(
  evaluateCourseDetailed(eligibleApplicant, { ...baseRule, sourcePage: 0 }).outcome,
  "not_yet_supported"
);

// Public registry must stay empty until real reviewed rules exist
assert.equal(verifiedCourseRules.length, 0);
assert.equal(
  findVerifiedCourseRule(verifiedCourseRules, "TEST001", "2025/2026"),
  undefined
);

console.log("Course eligibility fixture tests passed");
console.log("Cases: legacy mapping, detailed outcomes, any-of groups, boundaries, empty registry");
