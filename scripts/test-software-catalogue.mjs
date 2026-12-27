import assert from "node:assert/strict";
import { SOFTWARE_PROFILES, getSoftwareProfile, hasConfirmedFreePlan } from "../lib/software.ts";

assert.equal(new Set(SOFTWARE_PROFILES.map(p => p.slug)).size, SOFTWARE_PROFILES.length);
const zendesk = getSoftwareProfile("zendesk");
assert.ok(zendesk);
assert.ok(zendesk.sources.length >= 3);
assert.equal(hasConfirmedFreePlan(zendesk), false);
assert.equal(hasConfirmedFreePlan(getSoftwareProfile("intercom")), false);
assert.equal(hasConfirmedFreePlan(getSoftwareProfile("helpscout")), true);
for (const freePlan of ["No permanent free tier.", "Trial only; no free edition.", "A permanent free subscription was not verified."]) {
  assert.equal(hasConfirmedFreePlan({ freePlan }), false);
}
assert.equal(hasConfirmedFreePlan({freePlan:"A free edition is advertised."}), true);
console.log("Software catalogue regression passed:", SOFTWARE_PROFILES.length, "unique profiles, trial exclusion and affirmative free-plan handling.");
