/**
 * Ensures draft-course-rules is never wired into the public eligibility path.
 */
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const enginePath = join(root, "lib/university/sri-lanka/course-eligibility.ts");
const verifiedPath = join(root, "lib/university/sri-lanka/verified-course-rules.ts");
const draftPath = join(root, "lib/university/sri-lanka/draft-course-rules.ts");

let failed = false;

function fail(msg) {
  console.error("FAIL:", msg);
  failed = true;
}

for (const p of [enginePath, verifiedPath, draftPath]) {
  if (!existsSync(p)) fail(`missing ${p}`);
}

const engineSrc = readFileSync(enginePath, "utf8");
if (/draft-course-rules|draftCourseRules/.test(engineSrc)) {
  fail("course-eligibility.ts must not import draft rules");
}

const draftSrc = readFileSync(draftPath, "utf8");
if (!draftSrc.includes("draftCourseRules")) fail("draft registry missing export");

if (failed) {
  process.exit(1);
}
console.log("OK: draft rules isolated from public eligibility path");
