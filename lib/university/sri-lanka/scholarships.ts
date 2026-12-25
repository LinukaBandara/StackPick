/**
 * Sri Lanka scholarship records.
 *
 * Public pages must only consume `getPublishedScholarships()`.
 * Do not add awards without an official source URL, academic year or cycle,
 * and an explicit publication status of "published".
 */

export type ScholarshipKind =
  | "government"
  | "university"
  | "private"
  | "international";

export type ScholarshipPublicationStatus =
  | "draft"
  | "source_verified"
  | "published"
  | "blocked";

export type ScholarshipRecord = {
  id: string;
  name: string;
  provider: string;
  kind: ScholarshipKind;
  countryCode: "LK";
  eligibilitySummary: string;
  nationalityRestrictions?: string;
  academicRequirements?: string;
  financialRequirements?: string;
  awardValue?: string;
  coverage?: string;
  applicationDeadline?: string;
  applicationUrl: string;
  sourceTitle: string;
  sourceUrl: string;
  lastVerifiedOn: string;
  status: ScholarshipPublicationStatus;
  /** Why it is not public, when status is not published. */
  holdReason?: string;
};

/**
 * Registry. Intentionally empty of published rows.
 * Draft rows may live here later, but only `status: "published"` is shown.
 */
export const sriLankaScholarships: ScholarshipRecord[] = [];

export function getPublishedScholarships(): ScholarshipRecord[] {
  return sriLankaScholarships.filter((row) => row.status === "published");
}

export function assertNoUnsourcedPublishedScholarships(
  rows: ScholarshipRecord[] = sriLankaScholarships
): void {
  for (const row of rows) {
    if (row.status !== "published") continue;
    if (!row.sourceUrl.startsWith("https://") || !row.applicationUrl.startsWith("https://")) {
      throw new Error(`Scholarship ${row.id} is published without https source and application URLs.`);
    }
    if (!row.lastVerifiedOn || !row.name || !row.provider) {
      throw new Error(`Scholarship ${row.id} is missing required public fields.`);
    }
  }
}
