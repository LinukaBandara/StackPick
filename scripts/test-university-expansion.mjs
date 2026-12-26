import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {INTERNATIONAL_GUIDES,getInternationalGuide} from "../lib/university/international-guides.ts";
import {compareHistoricalScore,parseScore} from "../lib/university/sri-lanka/historical-comparison.ts";
assert.equal(INTERNATIONAL_GUIDES.length,5);
assert.equal(new Set(INTERNATIONAL_GUIDES.map(g=>g.slug)).size,5);
assert.equal(getInternationalGuide("unknown"),undefined);
for(const g of INTERNATIONAL_GUIDES){
 assert.ok(g.steps.length>=3);
 for(const source of [g.search,g.funding,...g.steps.map(s=>s.source)]){
  assert.ok(source.label.length>0);assert.equal(new URL(source.url).protocol,"https:");
 }
}
assert.equal(parseScore("1.0001"),10001);
assert.equal(parseScore("-0.0001"),-1);
assert.equal(parseScore(" 0 "),0);
for(const invalid of ["","NaN","Infinity","1e0","1.00001","2a","--1","NQC","0x10"])assert.equal(parseScore(invalid),null);
assert.deepEqual(compareHistoricalScore("1.01","1.0100"),{status:"equal",difference:0});
assert.deepEqual(compareHistoricalScore("1.0001","1"),{status:"above",difference:0.0001});
assert.deepEqual(compareHistoricalScore("-0.0001","0"),{status:"below",difference:-0.0001});
assert.deepEqual(compareHistoricalScore("1.2","nqc"),{status:"nqc"});
assert.deepEqual(compareHistoricalScore("1.2",""),{status:"invalid"});
assert.deepEqual(compareHistoricalScore("1.2","x"),{status:"invalid"});
const client=readFileSync("app/university/sri-lanka/z-score/ManualComparison.tsx","utf8");
assert.doesNotMatch(client,/fetch\(|sendBeacon\(|localStorage|sessionStorage|gtag\(|ugc-cutoffs/);
assert.match(readFileSync("app/university/sri-lanka/cutoffs/page.tsx","utf8"),/notFound\(\)/);
console.log("International source registry and exact historical comparison tests passed.");
