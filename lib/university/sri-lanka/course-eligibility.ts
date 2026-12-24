/** Course rules are never inferred from historical cut-offs or faculty guidance. */
export type Decision = "eligible" | "ineligible" | "insufficient_evidence";
export type SubjectRule = { subjects: string[]; count: number; minimumGrade: "S" | "C" | "B" | "A" };
export type CourseRule = {
  uniCode: string;
  admissionYear: string;
  sourceId: string;
  sourcePage: number;
  review: "verified" | "provisional";
  subjectRules: SubjectRule[];
  additionalRequirements: "none" | "present" | "unknown";
};
export type Applicant = {
  admissionYear: string;
  grades: Record<string, "S" | "C" | "B" | "A" | "F">;
  generalMinimum: Decision;
};
const rank = { F: 0, S: 1, C: 2, B: 3, A: 4 };
/** Only use with independently verified, complete course rules for the cycle. */
export function evaluateCourse(applicant: Applicant, rule: CourseRule | undefined): Decision {
  if (!rule || rule.review !== "verified" || !rule.sourceId || rule.sourcePage < 1 ||
      rule.admissionYear !== applicant.admissionYear || !rule.uniCode ||
      rule.additionalRequirements !== "none" || !rule.subjectRules.length) return "insufficient_evidence";
  if (applicant.generalMinimum !== "eligible") return applicant.generalMinimum;
  for (const group of rule.subjectRules) {
    if (!Number.isInteger(group.count) || group.count < 1 || group.count > new Set(group.subjects).size) return "insufficient_evidence";
    const matched = [...new Set(group.subjects)].filter(s => applicant.grades[s] && rank[applicant.grades[s]] >= rank[group.minimumGrade]);
    if (matched.length < group.count) {
      const unknown = [...new Set(group.subjects)].filter(s => applicant.grades[s] === undefined).length;
      return matched.length + unknown >= group.count ? "insufficient_evidence" : "ineligible";
    }
  }
  return "eligible";
}
