import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildCourseIdentities } from "../lib/university/sri-lanka/course-identity.ts";
import { verifiedProgrammeFields } from "../lib/university/sri-lanka/programme-fields.ts";

const dataset = JSON.parse(
  readFileSync(new URL("../data/university/sri-lanka/ugc-cutoffs-2025-2026.json", import.meta.url), "utf8")
);
const identities = buildCourseIdentities(dataset);
const identitiesById = new Map(identities.map((identity) => [identity.id, identity]));
const programmeIds = new Set();

for (const programme of verifiedProgrammeFields) {
  const id = programme.courseIdentityId;
  assert.ok(!programmeIds.has(id), "Duplicate programme field record: " + id);
  programmeIds.add(id);

  const identity = identitiesById.get(id);
  assert.ok(identity, "Programme record has no course identity: " + id);
  assert.equal(programme.courseTitle, identity.courseTitle, "Course title mismatch: " + id);
  assert.equal(programme.institutionName, identity.institutionName, "Institution mismatch: " + id);

  assert.ok(programme.sources.length > 0, "Missing official source: " + id);
  assert.equal(new Date(programme.reviewedAt).toISOString().slice(0, 10), programme.reviewedAt, "Invalid reviewedAt: " + id);
  assert.ok(["verified", "partial"].includes(programme.review), "Invalid review status: " + id);

  for (const source of programme.sources) {
    const url = new URL(source.url);
    assert.equal(url.protocol, "https:", "Non-HTTPS source URL: " + id);
    assert.ok(url.hostname.endsWith(".lk"), "Non-Sri Lankan official domain requires manual review: " + source.url);
    assert.ok(source.label.trim().length > 0, "Missing source label: " + id);
  }

  if (programme.review === "verified") {
    assert.ok(
      programme.faculty || programme.qualificationAwarded || programme.duration || programme.campusOrLocation,
      "Verified record has no substantive programme field: " + id
    );
  }
}

assert.ok(verifiedProgrammeFields.length >= 40, "Expected expanded Sri Lanka programme coverage after this batch");
console.log("Sri Lanka programme metadata integrity tests passed");
console.log(
  "Programme records: " + verifiedProgrammeFields.length +
  "; verified: " + verifiedProgrammeFields.filter((p) => p.review === "verified").length +
  "; partial: " + verifiedProgrammeFields.filter((p) => p.review === "partial").length
);
console.log("Matched course identities: " + programmeIds.size + "; total available identities: " + identities.length);
