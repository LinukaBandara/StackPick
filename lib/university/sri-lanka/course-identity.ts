/**
 * Course–institution identity catalogue for Sri Lanka UGC 2025/2026.
 *
 * Derived from the imported cutoff dataset for directory and search scaffolding only.
 * Does NOT expose district cutoff values, eligibility rules, or Uni-Codes.
 * Does NOT assert that a title is a current Uni-Code entry without separate verification.
 */

export type CourseIdentity = {
  /** Stable slug: course + institution */
  id: string;
  courseTitle: string;
  institutionName: string;
  allIslandMerit: boolean;
  aptitudeTest: boolean;
  admissionAcademicYear: string;
  examinationYear: number;
  /** Always provisional until Uni-Code mapping is independently reviewed */
  status: "identity_from_cutoff_table_needs_unicode_mapping";
};

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Build identity rows from the cutoff JSON shape used in
 * data/university/sri-lanka/ugc-cutoffs-2025-2026.json
 */
export function buildCourseIdentities(dataset: {
  admissionAcademicYear: string;
  examinationYear: number;
  courses: Array<{
    course: string;
    university: string;
    allIslandMerit?: boolean;
    aptitudeTest?: boolean;
  }>;
}): CourseIdentity[] {
  const seen = new Set<string>();
  const rows: CourseIdentity[] = [];

  for (const row of dataset.courses) {
    const id = `${slugify(row.course)}--${slugify(row.university)}`;
    if (seen.has(id)) continue;
    seen.add(id);
    rows.push({
      id,
      courseTitle: row.course,
      institutionName: row.university,
      allIslandMerit: Boolean(row.allIslandMerit),
      aptitudeTest: Boolean(row.aptitudeTest),
      admissionAcademicYear: dataset.admissionAcademicYear,
      examinationYear: dataset.examinationYear,
      status: "identity_from_cutoff_table_needs_unicode_mapping",
    });
  }

  return rows.sort((a, b) =>
    a.courseTitle === b.courseTitle
      ? a.institutionName.localeCompare(b.institutionName)
      : a.courseTitle.localeCompare(b.courseTitle)
  );
}

export const COURSE_IDENTITY_STATUS_LABEL =
  "Course identity from UGC cutoff table — Uni-Code mapping not yet independently verified";
