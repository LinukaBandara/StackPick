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
  assert.ok(!programmeIds.has(programme.courseIdentityId), \`Duplicate programme field record: \${programme.courseIdentityId}\`);
  programmeIds.add(programme.courseIdentityId);

  const identity = identitiesById.get(programme.courseIdentityId);
  assert.ok(identity, \`Programme record has no course identity: \${programme.courseIdentityId}\`);
  assert.equal(programme.courseTitle, identity.courseTitle, \`Course title mismatch: \${programme.courseIdentityId}\`);
  assert.equal(programme.institutionName, identity.institutionName, \`Institution mismatch: \${programme.courseIdentityId}\`);

  assert.ok(programme.sources.length > 0, \`Missing official source: \${programme.courseIdentityId}\`);
  assert.match(programme.reviewedAt, /^\d{4}-\d{2}-\d{2}$/, \`Invalid reviewedAt: \${programme.courseIdentityId}\`);
  assert.ok(["verified", "partial"].includes(programme.review), \`Invalid review status: \${programme.courseIdentityId}\`);

  for (const source of programme.sources) {
    const url = new URL(source.url);
    assert.equal(url.protocol, "https:", \`Non-HTTPS source URL: \${programme.courseIdentityId}\`);
    assert.ok(url.hostname.endsWith(".lk"), \`Non-Sri Lankan official domain requires manual review: \${source.url}\`);
    assert.ok(source.label.trim().length > 0, \`Missing source label: \${programme.courseIdentityId}\`);
  }

  if (programme.review === "verified") {
    assert.ok(
      programme.faculty || programme.qualificationAwarded || programme.duration || programme.campusOrLocation,
      \`Verified record has no substantive programme field: \${programme.courseIdentityId}\`
    );
  }
}

assert.ok(verifiedProgrammeFields.length >= 40, "Expected expanded Sri Lanka programme coverage after this batch");
console.log("Sri Lanka programme metadata integrity tests passed");
console.log(\`Programme records: \${verifiedProgrammeFields.length}; verified: \${verifiedProgrammeFields.filter((p) => p.review === "verified").length}; partial: \${verifiedProgrammeFields.filter((p) => p.review === "partial").length}\`);
console.log(\`Matched course identities: \${programmeIds.size}; total available identities: \${identities.length}\`);
