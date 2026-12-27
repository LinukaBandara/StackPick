import assert from "node:assert/strict";
const base = process.env.STACKPICK_TEST_URL || "http://127.0.0.1:3010";
const routes = [
  "/", "/best", "/software", "/categories", "/comparisons", "/guides",
  "/best/invoicing-software", "/university", "/university/methodology",
  "/university/sri-lanka", "/university/sri-lanka/courses", "/university/sri-lanka/find", "/university/sri-lanka/cutoff-guide", "/university/sri-lanka/planner",
  "/university/sri-lanka/universities", "/university/sri-lanka/compare",
  "/university/sri-lanka/shortlist", "/university/sri-lanka/requirements",
  "/university/international", "/university/international/united-kingdom", "/university/international/australia", "/university/international/canada", "/university/international/united-states", "/university/international/germany", "/university/international/ireland", "/university/international/netherlands", "/university/international/new-zealand", "/university/sri-lanka/z-score", "/university/sri-lanka/languages",
  "/university/sri-lanka/sources", "/university/sri-lanka/history", "/university/sri-lanka/guide", "/university/sri-lanka/scholarships",
  "/university/sri-lanka/courses/quantity-surveying--university-of-moratuwa"
];
for (const path of routes) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.match(html, /<h1[\s>]/, path + " should have a visible-heading element");
  if(path.startsWith("/university")){
    assert.match(html,/aria-label="Student navigation"/);
    assert.doesNotMatch(html,/aria-label="Search comparisons"/);
  }else assert.match(html,/aria-label="Search comparisons"/);
  if (path.startsWith("/university/international/")) assert.match(html,/Find and check institutions/);
  if (path.endsWith("/shortlist") || path.endsWith("/z-score") || path.endsWith("/languages") || path.endsWith("/history")) assert.match(html, /name="robots" content="noindex, follow"/);
  if (path.endsWith("/scholarships")) assert.match(html, /name="robots" content="noindex, follow"/);
}
for(const lang of ["si","ta"]){
 const html=await (await fetch(base+"/university/sri-lanka?lang="+lang)).text();
 assert.match(html,new RegExp('<section[^>]+lang="'+lang+'"'));
}
const finder=await (await fetch(base+"/university/sri-lanka/find")).text();
assert.match(finder,/Choose your A\/L stream/);
assert.ok(!finder.includes("districtCutoffs"),"Finder must not serialize private cutoff values");
const malformed=await (await fetch(base+"/university/sri-lanka?lang=unknown")).text();
assert.match(malformed,/<section[^>]+lang="en"/);
const blocked = await fetch(base + "/university/sri-lanka/cutoffs");
if(process.env.STACKPICK_TEST_CUTOFF_PREVIEW==="1"){
 assert.equal(blocked.status,200,"Explicitly enabled local review preview");
 const html=await blocked.text();
 assert.match(html,/university matches\./);
 assert.ok(!html.includes("districtCutoffs"),"raw dataset serialized in preview HTML");
 assert.match(html,/name="robots" content="noindex, nofollow"/);
 for(const lang of ["si","ta"]){const localized=await fetch(base+"/university/sri-lanka/cutoffs?lang="+lang);assert.equal(localized.status,200);const markup=await localized.text();assert.match(markup,new RegExp('edu-localized-match" lang="'+lang+'"'));assert.ok(!markup.includes("districtCutoffs"));}
}else assert.equal(blocked.status, 404, "Unreleased cutoff explorer must not be public");
const endpoint=base+"/api/university/cutoff-match";
const post=(body)=>fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
const matched=await post({district:"Ratnapura",score:"2.9999",interest:"medicine"});
if(process.env.STACKPICK_TEST_CUTOFF_PREVIEW==="1"){
 assert.equal(matched.status,200);
 const result=await matched.json();
 assert.equal(result.total,result.numeric+result.nqc+result.missing);
 assert.ok(result.percentage===null||(result.percentage>=0&&result.percentage<=100));
 assert.ok(result.examples.length<=12);
 assert.ok(result.belowExamples.length<=12&&result.unavailableExamples.length<=12);
 for(const card of [...result.examples,...result.belowExamples,...result.unavailableExamples])assert.deepEqual(Object.keys(card).sort(),["allIslandMerit","aptitudeTest","course","id","university"]);
 assert.ok(!JSON.stringify(result).includes("districtCutoffs"));
 assert.ok(!JSON.stringify(result).includes("sourcePage"));
 assert.match(matched.headers.get("cache-control"),/no-store/);
 assert.equal((await post({district:"Ratnapura",score:"invalid",interest:""})).status,400);
 assert.equal((await post({district:"Ratnapura",score:"1",interest:"",grades:["A","B","S"]})).status,400);
 assert.equal((await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/jsonp"},body:"{}"})).status,415);
 assert.equal((await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Origin":"https://unrelated.example"},body:"{}"})).status,403);
 assert.equal((await post({district:"Ratnapura",score:"1",interest:"x".repeat(2000)})).status,413);
}else assert.equal(matched.status,404);
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
assert.ok(sitemap.includes("/university/methodology"));
assert.ok(sitemap.includes("/university/sri-lanka/find"));
assert.ok(sitemap.includes("/university/sri-lanka/cutoff-guide"));
const guideHtml=await (await fetch(base+"/university/sri-lanka/cutoff-guide")).text();
assert.match(guideHtml,/UGC cutoff PDF/);
assert.doesNotMatch(guideHtml,/districtCutoffs/);
assert.doesNotMatch(guideHtml,/name="robots" content="noindex/);
assert.ok(sitemap.includes("/best/invoicing-software"));
assert.ok(!sitemap.includes("/university/sri-lanka/shortlist"));
assert.ok(!sitemap.includes("/university/sri-lanka/z-score"));
assert.ok(!sitemap.includes("/university/sri-lanka/languages"));
assert.ok(sitemap.includes("/university/international/germany"));
assert.ok(sitemap.includes("/university/sri-lanka/sources"));
assert.ok(!sitemap.includes("/university/sri-lanka/history"));
assert.equal((await fetch(base + "/university/international/unknown")).status, 404);
assert.ok(!sitemap.includes("/university/sri-lanka/cutoffs"));
assert.ok(!sitemap.includes("/university/sri-lanka/scholarships"));
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(locs.length, new Set(locs).size);
console.log(`HTTP smoke checks passed for ${routes.length} routes, cutoff release switch, and ${locs.length} sitemap URLs.`);

const plannerPath="/university/sri-lanka/planner";
const plannerHtml=await (await fetch(base+plannerPath)).text();
assert.match(plannerHtml,/Plan your degree choices/);
assert.doesNotMatch(plannerHtml,/districtCutoffs/);
assert.ok(sitemap.includes(plannerPath+"</loc>"));
for(const lang of ["si","ta"]){
 const html=await (await fetch(base+plannerPath+"?lang="+lang)).text();
 assert.match(html,new RegExp('<div lang="'+lang+'">'));
 assert.match(html,/name="robots" content="noindex, follow"/);
 assert.doesNotMatch(html,/districtCutoffs/);
}
for(const country of ["ireland","netherlands","new-zealand"])assert.ok(sitemap.includes("/university/international/"+country+"</loc>"));
console.log("Degree planner translations, noindex previews, privacy and new international sitemap entries passed.");
