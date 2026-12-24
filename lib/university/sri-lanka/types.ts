export type VerificationStatus = "draft" | "extracted" | "needs_review" | "verified" | "published" | "superseded";
export type CutoffValue = { kind: "score"; value: number } | { kind: "no_qualified_candidates" } | { kind: "not_published" };

export type OfficialSourceRef = {
  sourceId: string;
  url: string;
  academicYear: string;
  examinationYear?: number;
  pageOrTable: string;
};

export type UniversityInstitution = {
  id: string;
  officialName: string;
  abbreviation: string;
  institutionType: "university" | "campus" | "school" | "institute";
  source: OfficialSourceRef;
  status: VerificationStatus;
};

export type CourseRequirement = {
  id: string;
  uniCode: string;
  officialCourseTitle: string;
  subjectRules: Array<{
    requirement: "all_of" | "any_of" | "minimum_grade" | "ol_requirement" | "aptitude_test";
    subjects: string[];
    minimumGrade?: string;
    notes?: string;
  }>;
  eligibleStreams: string[];
  institutions: string[];
  source: OfficialSourceRef;
  status: VerificationStatus;
};

export type HistoricalCutoff = {
  id: string;
  admissionAcademicYear: string;
  examinationYear: number;
  courseUniCode: string;
  institutionId: string;
  district: string | null;
  selectionBasis: "all_island_merit" | "district_quota" | "special_provision" | "not_specified";
  cutoff: CutoffValue;
  source: OfficialSourceRef;
  extractedAt: string;
  reviewedAt?: string;
  reviewer?: string;
  status: VerificationStatus;
};

export function isPublishable(status: VerificationStatus): boolean {
  return status === "verified" || status === "published";
}
