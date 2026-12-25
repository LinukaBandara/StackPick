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
 * Match course identity rows to an institution via explicit identityNames.
 * Names come from the cutoff identity table — no fuzzy or invented aliases.
 */
export function getCoursesForInstitution(institution: UGCInstitution): CourseIdentity[] {
  const names = new Set(institution.identityNames);
  return getCourseIdentities().filter((c) => names.has(c.institutionName));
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

/** Coverage check: every cutoff identity institution name maps to exactly one registry record. */
export function auditInstitutionIdentityCoverage(): {
  unmatchedCutoffNames: string[];
  institutionsWithZeroCourses: string[];
  totalIdentityRows: number;
  matchedRows: number;
} {
  const identities = getCourseIdentities();
  const matched = new Set<string>();
  const byName = new Map<string, string>();

  for (const inst of sriLankaUGCInstitutions) {
    for (const n of inst.identityNames) {
      byName.set(n, inst.id);
    }
  }

  let matchedRows = 0;
  for (const row of identities) {
    if (byName.has(row.institutionName)) {
      matched.add(row.institutionName);
      matchedRows += 1;
    }
  }

  const unmatchedCutoffNames = [
    ...new Set(identities.map((r) => r.institutionName).filter((n) => !byName.has(n))),
  ].sort();

  const institutionsWithZeroCourses = sriLankaUGCInstitutions
    .filter((i) => getCoursesForInstitution(i).length === 0)
    .map((i) => i.name);

  return {
    unmatchedCutoffNames,
    institutionsWithZeroCourses,
    totalIdentityRows: identities.length,
    matchedRows,
  };
}
