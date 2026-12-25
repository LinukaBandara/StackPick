import cutoffDataset from "@/data/university/sri-lanka/ugc-cutoffs-2025-2026.json";
import {
  buildCourseIdentities,
  type CourseIdentity,
} from "@/lib/university/sri-lanka/course-identity";

type CutoffDataset = {
  admissionAcademicYear: string;
  examinationYear: number;
  courses: Array<{
    course: string;
    university: string;
    allIslandMerit?: boolean;
    aptitudeTest?: boolean;
  }>;
};

let cached: CourseIdentity[] | null = null;

export function getCourseIdentities(): CourseIdentity[] {
  if (cached) return cached;
  cached = buildCourseIdentities(cutoffDataset as CutoffDataset);
  return cached;
}

export function getCourseIdentityInstitutions(): string[] {
  return [...new Set(getCourseIdentities().map((c) => c.institutionName))].sort((a, b) =>
    a.localeCompare(b)
  );
}

export function getCourseIdentityStats() {
  const rows = getCourseIdentities();
  return {
    total: rows.length,
    institutions: getCourseIdentityInstitutions().length,
    aptitudeTest: rows.filter((r) => r.aptitudeTest).length,
    allIslandMerit: rows.filter((r) => r.allIslandMerit).length,
    admissionAcademicYear: rows[0]?.admissionAcademicYear ?? "2025/2026",
    examinationYear: rows[0]?.examinationYear ?? 2025,
  };
}

export function getCourseIdentityById(id: string): CourseIdentity | undefined {
  return getCourseIdentities().find((c) => c.id === id);
}
