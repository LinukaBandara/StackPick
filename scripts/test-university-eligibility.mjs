import assert from "node:assert/strict";
import { evaluateCourse } from "../lib/university/sri-lanka/course-eligibility.ts";
// Synthetic rules only; not an actual UGC course.
const rule = { uniCode: "TEST", admissionYear: "2025/2026", sourceId: "fixture", sourcePage: 1, review: "verified", additionalRequirements: "none", subjectRules: [{ subjects: ["Physics"], count: 1, minimumGrade: "C" }] };
const applicant = { admissionYear: "2025/2026", grades: { Physics: "B" }, generalMinimum: "eligible" };
assert.equal(evaluateCourse(applicant, rule), "eligible");
assert.equal(evaluateCourse({ ...applicant, grades: { Physics: "S" } }, rule), "ineligible");
assert.equal(evaluateCourse({ ...applicant, grades: {} }, rule), "insufficient_evidence");
assert.equal(evaluateCourse(applicant, { ...rule, review: "provisional" }), "insufficient_evidence");
assert.equal(evaluateCourse(applicant, { ...rule, admissionYear: "2024/2025" }), "insufficient_evidence");
assert.equal(evaluateCourse(applicant, { ...rule, additionalRequirements: "present" }), "insufficient_evidence");
assert.equal(evaluateCourse({ ...applicant, generalMinimum: "ineligible" }, rule), "ineligible");
console.log("Course eligibility fixture tests passed");
