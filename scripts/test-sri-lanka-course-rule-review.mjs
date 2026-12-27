import assert from "node:assert/strict";
import { validateCourseRuleReviewDraft, validateCourseRuleReviewBatch } from "../lib/university/sri-lanka/course-rule-review.ts";

const validSyntheticDraft = {
  id: "synthetic-2025-2026-001A",
  courseIdentityId: "synthetic-course--synthetic-university",
  courseTitle: "Synthetic Course",
  institutionName: "Synthetic University",
  admissionYear: "2025/2026",
  examinationYear: 2025,
  uniCode: "001A",
  section22Reference: "2.2.3.1",
  identityMatch: "confirmed",
  sources: [{
    label: "Synthetic official source fixture",
    url: "https://example.org/synthetic-handbook.pdf",
    pdfPage: 57,
    printedPage: 50,
    section: "Synthetic section 2.2",
  }],
  alRequirements: {
    status: "reviewed",
    alternatives: [{ label: "Synthetic required subject alternative", groups: [{ label: "Synthetic subject group", subjects: ["Physics"], count: 1, minimumGrade: "S" }], distinctSubjectsAcrossGroups: true }],
  },
  olRequirements: { status: "not_applicable", requirements: [], notApplicableReason: "Synthetic source explicitly has no O/L requirement." },
  aptitudeRequirement: { status: "not_applicable", requirement: "unknown", notApplicableReason: "Synthetic source explicitly has no aptitude requirement." },
  exceptions: { status: "not_applicable", items: [], notApplicableReason: "Synthetic source explicitly lists no exceptions." },
  rightsReview: { status: "cleared", evidenceReference: "synthetic written clearance fixture", checkedBy: "rights-reviewer", checkedAt: "2026-12-26" },
  reviewStatus: "verified",
  extractedBy: "extractor-a",
  extractedAt: "2026-12-26",
  reviewedBy: "reviewer-b",
  reviewedAt: "2026-12-26",
};

const valid = validateCourseRuleReviewDraft(validSyntheticDraft);
assert.equal(valid.publishable, true);
assert.deepEqual(valid.blockers, []);

const blockedRights = validateCourseRuleReviewDraft({ ...validSyntheticDraft, rightsReview: { status: "pending" } });
assert.equal(blockedRights.publishable, false);
assert.ok(blockedRights.blockers.some((blocker) => blocker.includes("rights")));

const blockedSameReviewer = validateCourseRuleReviewDraft({ ...validSyntheticDraft, reviewedBy: "extractor-a" });
assert.ok(blockedSameReviewer.blockers.some((blocker) => blocker.includes("different people")));

const blockedUnknownAptitude = validateCourseRuleReviewDraft({
  ...validSyntheticDraft,
  aptitudeRequirement: { status: "reviewed", requirement: "unknown" },
});
assert.ok(blockedUnknownAptitude.blockers.some((blocker) => blocker.includes("unresolved")));

const blockedMissingOL = validateCourseRuleReviewDraft({
  ...validSyntheticDraft,
  olRequirements: { status: "not_started", requirements: [] },
});
assert.ok(blockedMissingOL.blockers.some((blocker) => blocker.includes("O/L")));

const blockedMapping = validateCourseRuleReviewDraft({ ...validSyntheticDraft, identityMatch: "pending" });
assert.ok(blockedMapping.blockers.some((blocker) => blocker.includes("mapping")));

const blockedSourcePage = validateCourseRuleReviewDraft({
  ...validSyntheticDraft,
  sources: [{ ...validSyntheticDraft.sources[0], pdfPage: 0 }],
});
assert.ok(blockedSourcePage.blockers.some((blocker) => blocker.includes("PDF page")));

console.log("Sri Lanka course-rule review gate tests passed (synthetic fixtures only).");
console.log("Cases: complete draft, rights gate, two-person review, aptitude, O/L, identity mapping and source-page validation.");


const duplicateMapping = validateCourseRuleReviewBatch([
  validSyntheticDraft,
  {
    ...validSyntheticDraft,
    id: "synthetic-duplicate-mapping",
    courseIdentityId: "another-course--synthetic-university",
    courseTitle: "Another Synthetic Course",
  },
]);
assert.equal(duplicateMapping.publishable, false);
assert.ok(duplicateMapping.records[1].blockers.some((blocker) => blocker.includes("already assigned")));

const confusedCourseCode = validateCourseRuleReviewDraft({
  ...validSyntheticDraft,
  section22Reference: "001A",
});
assert.ok(confusedCourseCode.blockers.some((blocker) => blocker.includes("hierarchical")));
console.log("Batch-level Uni-Code uniqueness and separate Section 2.2 course-code tests passed.");


const missingRightsEvidence = validateCourseRuleReviewDraft({
  ...validSyntheticDraft,
  rightsReview: { status: "cleared", checkedBy: "rights-reviewer", checkedAt: "2026-12-26" },
});
assert.ok(missingRightsEvidence.blockers.some((blocker) => blocker.includes("evidence reference")));

const unsupportedNotApplicable = validateCourseRuleReviewDraft({
  ...validSyntheticDraft,
  olRequirements: { status: "not_applicable", requirements: [] },
});
assert.ok(unsupportedNotApplicable.blockers.some((blocker) => blocker.includes("source-backed explanation")));

const emptyBatch = validateCourseRuleReviewBatch([]);
assert.equal(emptyBatch.publishable, false);
console.log("Additional release-gate tests passed: written rights evidence, not-applicable rationale and empty-batch rejection.");


const duplicateSubject = validateCourseRuleReviewDraft({
  ...validSyntheticDraft,
  alRequirements: {
    status: "reviewed",
    alternatives: [{ label: "Synthetic duplicate subject branch", groups: [{ subjects: ["Physics", "Physics"], count: 1, minimumGrade: "S" }], distinctSubjectsAcrossGroups: true }],
  },
});
assert.ok(duplicateSubject.blockers.some((blocker) => blocker.includes("repeat a subject")));

const invalidSubjectCount = validateCourseRuleReviewDraft({
  ...validSyntheticDraft,
  alRequirements: {
    status: "reviewed",
    alternatives: [{ label: "Synthetic invalid count branch", groups: [{ subjects: ["Physics"], count: 2, minimumGrade: "S" }], distinctSubjectsAcrossGroups: true }],
  },
});
assert.ok(invalidSubjectCount.blockers.some((blocker) => blocker.includes("invalid required subject count")));

const invalidOLGrade = validateCourseRuleReviewDraft({
  ...validSyntheticDraft,
  olRequirements: {
    status: "reviewed",
    requirements: [{ subject: "English", minimumGrade: "F" }],
  },
});
assert.ok(invalidOLGrade.blockers.some((blocker) => blocker.includes("invalid minimum grade")));

const emptyException = validateCourseRuleReviewDraft({
  ...validSyntheticDraft,
  exceptions: { status: "reviewed", items: ["  "] },
});
assert.ok(emptyException.blockers.some((blocker) => blocker.includes("cannot be blank")));

console.log("Detailed subject-group, O/L grade and exception structure tests passed.");


const alternativeBranches = validateCourseRuleReviewDraft({
  ...validSyntheticDraft,
  alRequirements: {
    status: "reviewed",
    alternatives: [
      { label: "Physics route", groups: [{ subjects: ["Physics"], count: 1, minimumGrade: "S" }], distinctSubjectsAcrossGroups: true },
      { label: "Chemistry route", groups: [{ subjects: ["Chemistry"], count: 1, minimumGrade: "S" }], distinctSubjectsAcrossGroups: true },
    ],
  },
});
assert.equal(alternativeBranches.publishable, true);

const missingSubjectAllocation = validateCourseRuleReviewDraft({
  ...validSyntheticDraft,
  alRequirements: {
    status: "reviewed",
    alternatives: [
      { label: "Unresolved group allocation", groups: [{ subjects: ["Physics"], count: 1, minimumGrade: "S" }] },
    ],
  },
});
assert.ok(missingSubjectAllocation.blockers.some((blocker) => blocker.includes("reused across requirement groups")));
console.log("A/L alternative-branch and subject-allocation semantics tests passed.");

import {evaluateReviewedRule} from "../lib/university/sri-lanka/reviewed-rule-engine.ts";
const student={admissionYear:"2025/2026",al:[{subject:"Physics",grade:"A"},{subject:"Chemistry",grade:"B"},{subject:"Mathematics",grade:"S"}],ol:{English:"C"},generalMinimum:"pass",aptitude:"unknown"};
assert.equal(evaluateReviewedRule(student,validSyntheticDraft).outcome,"meets_requirements");
assert.equal(evaluateReviewedRule(student,{...validSyntheticDraft,rightsReview:{status:"pending"}}).outcome,"not_yet_supported");
assert.equal(evaluateReviewedRule({...student,admissionYear:"2024/2025"},validSyntheticDraft).outcome,"not_yet_supported");
const reuseRule={...validSyntheticDraft,alRequirements:{status:"reviewed",alternatives:[{label:"Two required groups",groups:[{subjects:["Physics"],count:1,minimumGrade:"S"},{subjects:["Physics"],count:1,minimumGrade:"S"}],distinctSubjectsAcrossGroups:true}]}};
assert.equal(evaluateReviewedRule(student,reuseRule).outcome,"does_not_meet");
assert.equal(evaluateReviewedRule(student,{...reuseRule,alRequirements:{status:"reviewed",alternatives:[{...reuseRule.alRequirements.alternatives[0],distinctSubjectsAcrossGroups:false}]}}).outcome,"meets_requirements");
const alternativeRule={...reuseRule,alRequirements:{status:"reviewed",alternatives:[...reuseRule.alRequirements.alternatives,validSyntheticDraft.alRequirements.alternatives[0]]}};
assert.equal(evaluateReviewedRule(student,alternativeRule).outcome,"meets_requirements");
const extra={...validSyntheticDraft,olRequirements:{status:"reviewed",requirements:[{subject:"English",minimumGrade:"C"}]},aptitudeRequirement:{status:"reviewed",requirement:"required"}};
assert.equal(evaluateReviewedRule(student,extra).outcome,"more_information_needed");
assert.equal(evaluateReviewedRule({...student,aptitude:"pass"},extra).outcome,"meets_requirements");
assert.equal(evaluateReviewedRule({...student,aptitude:"pass",ol:{English:"S"}},extra).outcome,"does_not_meet");
assert.equal(evaluateReviewedRule({...student,al:[{subject:"Physics",grade:"unknown"},...student.al.slice(1)]},validSyntheticDraft).outcome,"more_information_needed");
assert.equal(evaluateReviewedRule(student,{...validSyntheticDraft,exceptions:{status:"reviewed",items:["Synthetic exception"]}}).outcome,"more_information_needed");
assert.equal(evaluateReviewedRule({...student,al:[student.al[0],student.al[0],student.al[1]]},validSyntheticDraft).outcome,"more_information_needed");
console.log("Reviewed-rule adapter: OR/AND, distinct allocation, O/L, aptitude, exceptions, unknowns and publication gates passed.");
