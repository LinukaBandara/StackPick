import assert from "node:assert/strict";
import { verifiedCourseRules } from "../lib/university/sri-lanka/verified-course-rules.ts";
import {
  draftCourseRules,
  assertNoDraftsLeakIntoVerified,
} from "../lib/university/sri-lanka/draft-course-rules.ts";

assert.equal(verifiedCourseRules.length, 0, "verified registry must stay empty until real reviews");
assert.equal(draftCourseRules.length, 0, "draft registry starts empty; add only real extractions");
assertNoDraftsLeakIntoVerified(verifiedCourseRules, draftCourseRules);
console.log("Draft/verified isolation checks passed");
