import type { SubjectRule } from "./course-eligibility";

export type ReviewSectionStatus = "not_started" | "extracted" | "reviewed" | "not_applicable";

export type CourseRuleReviewSource = {
  label: string;
  url: string;
  pdfPage: number;
  printedPage?: number;
  section: string;
};

export type OLevelRequirement = {
  subject: string;
  minimumGrade: "S" | "C" | "B" | "A";
};

export type ALSubjectAlternative = {
  label: string;
  /** Groups within one branch are AND; alternatives themselves are OR. */
  groups: SubjectRule[];
  /** Explicitly records whether one A/L subject may satisfy multiple groups. */
  distinctSubjectsAcrossGroups: boolean;
};

export type CourseRuleReviewDraft = {
  id: string;
  courseIdentityId: string;
  courseTitle: string;
  institutionName: string;
  admissionYear: string;
  examinationYear: number;
  uniCode: string;
  section22Reference: string;
  identityMatch: "pending" | "confirmed" | "mismatch";
  sources: CourseRuleReviewSource[];
  alRequirements: { status: ReviewSectionStatus; alternatives: ALSubjectAlternative[] };
  olRequirements: { status: ReviewSectionStatus; requirements: OLevelRequirement[]; notApplicableReason?: string };
  aptitudeRequirement: {
    status: ReviewSectionStatus;
    requirement: "required" | "not_required" | "unknown";
    notes?: string;
    notApplicableReason?: string;
  };
  exceptions: { status: ReviewSectionStatus; items: string[]; notApplicableReason?: string };
  rightsReview: {
    status: "pending" | "cleared" | "restricted";
    evidenceReference?: string;
    checkedBy?: string;
    checkedAt?: string;
  };
  reviewStatus: "discovered" | "extracted" | "needs_review" | "verified" | "published" | "superseded";
  extractedBy?: string;
  extractedAt?: string;
  reviewedBy?: string;
  reviewedAt?: string;
};

export type CourseRuleReviewValidation = {
  publishable: boolean;
  blockers: string[];
};

function isDate(value: string | undefined): boolean {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00.000Z");
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

/**
 * Release gate for extracted review drafts. It does not publish or register rules.
 * Rights clearance and independent two-person verification are mandatory.
 */
export function validateCourseRuleReviewDraft(
  draft: CourseRuleReviewDraft
): CourseRuleReviewValidation {
  const blockers: string[] = [];

  if (!draft.id.trim()) blockers.push("Missing stable review record ID.");
  if (!draft.courseIdentityId.trim()) blockers.push("Missing course identity ID.");
  if (!draft.courseTitle.trim()) blockers.push("Missing official course title.");
  if (!draft.institutionName.trim()) blockers.push("Missing institution name.");
  if (!/^\d{3}[A-Z]$/.test(draft.uniCode)) blockers.push("Uni-Code must match the official four-character format.");
  if (!/^2\.2(?:\.\d+)+$/.test(draft.section22Reference)) blockers.push("UGC Section 2.2 heading reference must use its hierarchical section format (for example, 2.2.3.1).");
  if (draft.identityMatch !== "confirmed") blockers.push("Course, institution and Uni-Code mapping has not been independently confirmed.");
  if (!draft.admissionYear.trim()) blockers.push("Missing admission academic year.");
  if (!Number.isInteger(draft.examinationYear) || draft.examinationYear < 2000) blockers.push("Invalid A/L examination year.");

  if (!draft.sources.length) blockers.push("At least one official source reference is required.");
  for (const source of draft.sources) {
    if (!source.label.trim()) blockers.push("A source reference is missing its label.");
    if (!source.section.trim()) blockers.push("A source reference is missing its section.");
    if (!Number.isInteger(source.pdfPage) || source.pdfPage < 1) blockers.push("A source reference has an invalid PDF page.");
    if (source.printedPage !== undefined && (!Number.isInteger(source.printedPage) || source.printedPage < 1)) blockers.push("A source reference has an invalid printed page.");
    try {
      const url = new URL(source.url);
      if (url.protocol !== "https:") blockers.push("All source references must use HTTPS.");
    } catch {
      blockers.push("A source reference has an invalid URL.");
    }
  }

  if (draft.alRequirements.status !== "reviewed") {
    blockers.push("A/L subject requirements have not completed independent review.");
  }
  if (draft.alRequirements.status === "reviewed" && !draft.alRequirements.alternatives.length) {
    blockers.push("Reviewed A/L requirements must contain at least one valid alternative branch.");
  }
  if (draft.alRequirements.status === "reviewed") {
    for (const alternative of draft.alRequirements.alternatives) {
      if (!alternative.label.trim()) blockers.push("Every A/L alternative branch needs a label.");
      if (!Array.isArray(alternative.groups) || alternative.groups.length === 0) {
        blockers.push("Every A/L alternative branch must contain at least one required subject group.");
        continue;
      }
      if (typeof alternative.distinctSubjectsAcrossGroups !== "boolean") {
        blockers.push("A/L alternatives must explicitly say whether subjects can be reused across requirement groups.");
      }
      for (const group of alternative.groups) {
        const subjects = group.subjects.filter((subject) => subject.trim().length > 0);
        if (subjects.length !== group.subjects.length || subjects.length === 0) blockers.push("A/L subject groups must contain non-empty subject names.");
        if (new Set(subjects).size !== subjects.length) blockers.push("A/L subject groups cannot repeat a subject.");
        if (!Number.isInteger(group.count) || group.count < 1 || group.count > subjects.length) blockers.push("A/L subject group has an invalid required subject count.");
        if (!["S", "C", "B", "A"].includes(group.minimumGrade)) blockers.push("A/L subject group has an invalid minimum grade.");
      }
    }
  }
  if (!["reviewed", "not_applicable"].includes(draft.olRequirements.status)) {
    blockers.push("O/L requirements have not been verified or explicitly marked not applicable.");
  }
  if (draft.olRequirements.status === "not_applicable" && !draft.olRequirements.notApplicableReason?.trim()) {
    blockers.push("O/L not-applicable status requires a source-backed explanation.");
  }
  if (draft.olRequirements.status === "reviewed" && !draft.olRequirements.requirements.length) {
    blockers.push("Reviewed O/L requirements must list at least one condition; use not_applicable only when the source confirms none.");
  }
  if (draft.olRequirements.status === "reviewed") {
    for (const requirement of draft.olRequirements.requirements) {
      if (!requirement.subject.trim()) blockers.push("O/L requirements need a subject name.");
      if (!["S", "C", "B", "A"].includes(requirement.minimumGrade)) blockers.push("O/L requirement has an invalid minimum grade.");
    }
  }
  if (!["reviewed", "not_applicable"].includes(draft.aptitudeRequirement.status)) {
    blockers.push("Aptitude/practical requirements have not been verified.");
  }
  if (draft.aptitudeRequirement.status === "not_applicable" && !draft.aptitudeRequirement.notApplicableReason?.trim()) {
    blockers.push("Aptitude not-applicable status requires a source-backed explanation.");
  }
  if (draft.aptitudeRequirement.status === "reviewed" && !["required", "not_required"].includes(draft.aptitudeRequirement.requirement)) {
    blockers.push("Aptitude/practical requirement is unresolved.");
  }
  if (!["reviewed", "not_applicable"].includes(draft.exceptions.status)) {
    blockers.push("Exceptions and special provisions have not been reviewed.");
  }
  if (draft.exceptions.status === "not_applicable" && !draft.exceptions.notApplicableReason?.trim()) {
    blockers.push("Exceptions not-applicable status requires a source-backed explanation.");
  }
  if (draft.exceptions.status === "reviewed" && draft.exceptions.items.length === 0) {
    blockers.push("Reviewed exceptions must list the applicable exception(s).");
  }
  if (draft.exceptions.status === "reviewed" && draft.exceptions.items.some((item) => !item.trim())) {
    blockers.push("Exception entries cannot be blank.");
  }
  if (draft.rightsReview.status !== "cleared") blockers.push("UGC/source reuse rights are not cleared for the intended publication.");
  if (draft.rightsReview.status === "cleared" && !draft.rightsReview.evidenceReference?.trim()) blockers.push("Rights clearance is missing its written evidence reference.");
  if (draft.rightsReview.status === "cleared" && !draft.rightsReview.checkedBy?.trim()) blockers.push("Rights clearance is missing the person who checked it.");
  if (draft.rightsReview.status === "cleared" && !isDate(draft.rightsReview.checkedAt)) blockers.push("Rights clearance is missing a valid check date.");
  if (draft.reviewStatus !== "verified" && draft.reviewStatus !== "published") {
    blockers.push("The review status is not verified or published.");
  }
  if (!draft.extractedBy?.trim() || !isDate(draft.extractedAt)) blockers.push("Extractor identity and valid extraction date are required.");
  if (!draft.reviewedBy?.trim() || !isDate(draft.reviewedAt)) blockers.push("Independent reviewer identity and valid review date are required.");
  if (draft.extractedBy && draft.reviewedBy && draft.extractedBy === draft.reviewedBy) {
    blockers.push("Extractor and reviewer must be different people.");
  }

  return { publishable: blockers.length === 0, blockers };
}


export type CourseRuleReviewBatchValidation = {
  publishable: boolean;
  records: Array<{ id: string; blockers: string[] }>;
};

/**
 * Batch-level consistency checks. A Uni-Code may identify only one course
 * identity per admission cycle, and one identity may not be assigned multiple
 * Uni-Codes in the same cycle.
 */
export function validateCourseRuleReviewBatch(
  drafts: CourseRuleReviewDraft[]
): CourseRuleReviewBatchValidation {
  const records = drafts.map((draft) => ({
    id: draft.id,
    blockers: [...validateCourseRuleReviewDraft(draft).blockers],
  }));
  if (drafts.length === 0) {
    return { publishable: false, records: [{ id: "batch", blockers: ["The review batch is empty."] }] };
  }
  const seenIds = new Map<string, number>();
  const seenIdentities = new Map<string, number>();
  const codeToIdentity = new Map<string, string>();
  const identityToCode = new Map<string, string>();

  drafts.forEach((draft, index) => {
    if (seenIds.has(draft.id)) {
      records[index].blockers.push("Duplicate review record ID in batch.");
    } else {
      seenIds.set(draft.id, index);
    }

    const identityKey = draft.admissionYear + ":" + draft.courseIdentityId;
    if (seenIdentities.has(identityKey)) {
      records[index].blockers.push("Duplicate course identity review record in the same admission cycle.");
    } else {
      seenIdentities.set(identityKey, index);
    }

    if (/^\d{3}[A-Z]$/.test(draft.uniCode)) {
      const codeKey = draft.admissionYear + ":" + draft.uniCode;
      const mappedIdentity = codeToIdentity.get(codeKey);
      if (mappedIdentity && mappedIdentity !== draft.courseIdentityId) {
        records[index].blockers.push("This Uni-Code is already assigned to another course identity in the same cycle.");
      } else {
        codeToIdentity.set(codeKey, draft.courseIdentityId);
      }
      const mappedCode = identityToCode.get(identityKey);
      if (mappedCode && mappedCode !== draft.uniCode) {
        records[index].blockers.push("This course identity is already assigned a different Uni-Code in the same cycle.");
      } else {
        identityToCode.set(identityKey, draft.uniCode);
      }
    }
  });

  return {
    publishable: records.every((record) => record.blockers.length === 0),
    records,
  };
}
