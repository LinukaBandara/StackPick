/**
 * Course-specific eligibility evaluation for Sri Lanka UGC admissions.
 *
 * SAFETY RULES
 * - Never infer course rules from historical cut-offs or faculty guidance pages.
 * - Only `verified` or `published` rules with complete source metadata may produce
 *   meets_requirements / does_not_meet outcomes.
 * - Missing, provisional, or incomplete rules always yield not_yet_supported or
 *   more_information_needed — never a fake negative eligibility verdict.
 * - Meeting recorded minimum conditions does NOT guarantee admission.
 */

export type Grade = "S" | "C" | "B" | "A" | "F";

export type EligibilityOutcome =
  | "meets_requirements"
  | "does_not_meet"
  | "more_information_needed"
  | "not_yet_supported";

/** @deprecated Use EligibilityOutcome */
export type Decision = "eligible" | "ineligible" | "insufficient_evidence";

export type SubjectRule = {
  /** Human-readable group label, e.g. "Required subjects" */
  label?: string;
  subjects: string[];
  /** How many distinct subjects from the list must meet the minimum grade */
  count: number;
  minimumGrade: Exclude<Grade, "F">;
};

export type CourseRule = {
  uniCode: string;
  officialCourseTitle: string;
  institutionName: string;
  admissionYear: string;
  examinationYear: number;
  sourceId: string;
  sourceUrl: string;
  sourcePage: number;
  review: "verified" | "published" | "provisional" | "needs_review";
  subjectRules: SubjectRule[];
  /**
   * Additional requirements beyond A/L subject combinations.
   * - none: verified that no further A/L-side conditions apply for this rule slice
   * - present: additional conditions exist; engine must not claim full eligibility
   * - unknown: not yet verified
   */
  additionalRequirements: "none" | "present" | "unknown";
  additionalRequirementsNote?: string;
  reviewedBy?: string;
  reviewedAt?: string;
};

export type Applicant = {
  admissionYear: string;
  grades: Record<string, Grade | undefined>;
  /** Result of the general minimum checker (three subjects + attempts + CGP) */
  generalMinimum: "eligible" | "ineligible" | "insufficient_evidence";
};

export type EligibilityReason = {
  code:
    | "rule_missing"
    | "rule_not_verified"
    | "source_incomplete"
    | "year_mismatch"
    | "additional_requirements_unresolved"
    | "general_minimum_not_met"
    | "general_minimum_unknown"
    | "subject_group_failed"
    | "subject_group_incomplete"
    | "subject_group_passed"
    | "all_checked_groups_passed";
  message: string;
  subjectGroupLabel?: string;
};

export type EligibilityResult = {
  outcome: EligibilityOutcome;
  reasons: EligibilityReason[];
  /** Plain-language summary for UI */
  summary: string;
  /** Always true disclaimer flag for UI */
  doesNotGuaranteeAdmission: true;
  ruleRef?: {
    uniCode: string;
    officialCourseTitle: string;
    institutionName: string;
    admissionYear: string;
    sourceUrl: string;
    sourcePage: number;
  };
};

const rank: Record<Grade, number> = { F: 0, S: 1, C: 2, B: 3, A: 4 };
const allowedMinimumGrades = new Set<Exclude<Grade, "F">>(["S", "C", "B", "A"]);

function isCompleteVerifiedRule(rule: CourseRule): boolean {
  if (rule.review !== "verified" && rule.review !== "published") return false;
  if (!rule.uniCode?.trim()) return false;
  if (!rule.officialCourseTitle?.trim()) return false;
  if (!rule.institutionName?.trim()) return false;
  if (!rule.sourceId?.trim() || !rule.sourceUrl?.trim()) return false;
  if (!Number.isInteger(rule.sourcePage) || rule.sourcePage < 1) return false;
  if (!rule.admissionYear?.trim()) return false;
  if (!Number.isInteger(rule.examinationYear) || rule.examinationYear < 2000) return false;
  if (!Array.isArray(rule.subjectRules) || rule.subjectRules.length === 0) return false;
  for (const group of rule.subjectRules) {
    if (!Array.isArray(group.subjects) || group.subjects.length === 0) return false;
    if (!Number.isInteger(group.count) || group.count < 1) return false;
    if (group.count > new Set(group.subjects).size) return false;
    if (!group.minimumGrade || !allowedMinimumGrades.has(group.minimumGrade)) return false;
  }
  return true;
}

function mapLegacyDecision(outcome: EligibilityOutcome): Decision {
  if (outcome === "meets_requirements") return "eligible";
  if (outcome === "does_not_meet") return "ineligible";
  return "insufficient_evidence";
}

/**
 * Evaluate an applicant against a single course rule.
 * Prefer `evaluateCourseDetailed` for UI. This keeps the legacy Decision union.
 */
export function evaluateCourse(applicant: Applicant, rule: CourseRule | undefined): Decision {
  return mapLegacyDecision(evaluateCourseDetailed(applicant, rule).outcome);
}

export function evaluateCourseDetailed(
  applicant: Applicant,
  rule: CourseRule | undefined
): EligibilityResult {
  const base = {
    doesNotGuaranteeAdmission: true as const,
  };

  if (!rule) {
    return {
      ...base,
      outcome: "not_yet_supported",
      reasons: [
        {
          code: "rule_missing",
          message: "No course-specific rule is registered for this programme and cycle.",
        },
      ],
      summary:
        "This course is not yet supported for course-specific eligibility checks. Use the minimum eligibility checker and official UGC sources.",
    };
  }

  const ruleRef = {
    uniCode: rule.uniCode,
    officialCourseTitle: rule.officialCourseTitle,
    institutionName: rule.institutionName,
    admissionYear: rule.admissionYear,
    sourceUrl: rule.sourceUrl,
    sourcePage: rule.sourcePage,
  };

  if (!isCompleteVerifiedRule(rule)) {
    return {
      ...base,
      outcome: "not_yet_supported",
      reasons: [
        {
          code: "rule_not_verified",
          message:
            "The course rule is missing required identity/source fields or is not marked verified/published.",
        },
      ],
      summary:
        "Course-specific eligibility is not yet supported for this programme. StackPick will not show a negative eligibility verdict from incomplete data.",
      ruleRef,
    };
  }

  if (rule.admissionYear !== applicant.admissionYear) {
    return {
      ...base,
      outcome: "not_yet_supported",
      reasons: [
        {
          code: "year_mismatch",
          message: `Rule cycle ${rule.admissionYear} does not match applicant cycle ${applicant.admissionYear}.`,
        },
      ],
      summary: "This rule applies to a different admission cycle and cannot be used for this check.",
      ruleRef,
    };
  }

  if (rule.additionalRequirements === "unknown" || rule.additionalRequirements === "present") {
    return {
      ...base,
      outcome: "not_yet_supported",
      reasons: [
        {
          code: "additional_requirements_unresolved",
          message:
            rule.additionalRequirements === "present"
              ? rule.additionalRequirementsNote ||
                "Additional requirements (for example O/L or aptitude tests) are recorded but not fully modelled for automated checking."
              : "Additional requirements for this course have not been fully verified.",
        },
      ],
      summary:
        "Course-specific eligibility cannot be confirmed yet because additional requirements are unresolved. Check the official UGC handbook and university notices.",
      ruleRef,
    };
  }

  if (applicant.generalMinimum === "ineligible") {
    return {
      ...base,
      outcome: "does_not_meet",
      reasons: [
        {
          code: "general_minimum_not_met",
          message: "The published general minimum admission conditions are not met based on the answers provided.",
        },
      ],
      summary:
        "Based on your answers, the general UGC minimum conditions are not met. Course-specific subjects were not evaluated. This is guidance only, not an official decision.",
      ruleRef,
    };
  }

  if (applicant.generalMinimum === "insufficient_evidence") {
    return {
      ...base,
      outcome: "more_information_needed",
      reasons: [
        {
          code: "general_minimum_unknown",
          message: "General minimum conditions could not be confirmed from the answers provided.",
        },
      ],
      summary: "More information is needed about the general minimum conditions before course-specific rules can be applied.",
      ruleRef,
    };
  }

  const reasons: EligibilityReason[] = [];

  for (const group of rule.subjectRules) {
    const label = group.label || `Need ${group.count} of: ${group.subjects.join(", ")}`;
    const uniqueSubjects = [...new Set(group.subjects)];
    const matched = uniqueSubjects.filter((s) => {
      const g = applicant.grades[s];
      return g !== undefined && rank[g] >= rank[group.minimumGrade];
    });
    const unknown = uniqueSubjects.filter((s) => applicant.grades[s] === undefined);

    if (matched.length >= group.count) {
      reasons.push({
        code: "subject_group_passed",
        message: `Met “${label}” (minimum ${group.minimumGrade}).`,
        subjectGroupLabel: label,
      });
      continue;
    }

    if (matched.length + unknown.length >= group.count) {
      reasons.push({
        code: "subject_group_incomplete",
        message: `Not enough graded subjects reported for “${label}” (need ${group.count} at ${group.minimumGrade} or above).`,
        subjectGroupLabel: label,
      });
      return {
        ...base,
        outcome: "more_information_needed",
        reasons,
        summary: `More subject grades are needed to evaluate “${label}”. Other answers were kept.`,
        ruleRef,
      };
    }

    reasons.push({
      code: "subject_group_failed",
      message: `Did not meet “${label}” (need ${group.count} at ${group.minimumGrade} or above).`,
      subjectGroupLabel: label,
    });
    return {
      ...base,
      outcome: "does_not_meet",
      reasons,
      summary: `Based on the grades provided, the recorded requirement “${label}” is not met. This does not replace an official UGC decision and does not guarantee or deny admission on its own.`,
      ruleRef,
    };
  }

  reasons.push({
    code: "all_checked_groups_passed",
    message: "All modelled subject groups for this verified rule were met.",
  });

  return {
    ...base,
    outcome: "meets_requirements",
    reasons,
    summary:
      "Your answers meet the recorded minimum subject conditions for this course rule. This does not guarantee admission, selection, or registration.",
    ruleRef,
  };
}

/** Lookup helper — returns undefined when the course is not in the verified registry. */
export function findVerifiedCourseRule(
  rules: CourseRule[],
  uniCode: string,
  admissionYear: string
): CourseRule | undefined {
  return rules.find(
    (r) =>
      r.uniCode === uniCode &&
      r.admissionYear === admissionYear &&
      (r.review === "verified" || r.review === "published")
  );
}
