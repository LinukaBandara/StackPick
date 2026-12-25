import { sriLankaUGCInstitutions, type UGCInstitution } from "./institutions";
import { getCourseIdentities } from "./load-course-identities";
import type { CourseIdentity } from "./course-identity";

export function getInstitutionById(id: string): UGCInstitution | undefined {
  return sriLankaUGCInstitutions.find((i) => i.id === id);
}

export function getInstitutionBySlug(slug: string): UGCInstitution | undefined {
  return getInstitutionById(slug);
}

/**
 * Match course identity rows to an institution by exact institutionName.
 * Names come from the cutoff identity table and UGC list — no invented aliases.
 */
export function getCoursesForInstitution(institution: UGCInstitution): CourseIdentity[] {
  return getCourseIdentities().filter((c) => c.institutionName === institution.name);
}

export function listInstitutionIds(): string[] {
  return sriLankaUGCInstitutions.map((i) => i.id);
}

export const INSTITUTION_KIND_LABEL: Record<UGCInstitution["kind"], string> = {
  university: "State university",
  campus: "University campus",
  school: "School / specialised unit",
  institute: "Institute",
};
