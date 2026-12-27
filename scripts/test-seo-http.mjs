import assert from "node:assert/strict";
const base = process.env.STACKPICK_TEST_URL || "http://127.0.0.1:3010";
const canonicalOrigin = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.stackpick.tech").replace(/\/$/, "");
const recovered = ["/software/slack", "/software/monday", "/software/vercel"];
const canonicalRepairs = ["/comparisons", "/best/cloud-storage", "/best/track-business-expenses-without-spreadsheets", "/best/free-project-management-software"];
const pages = [...recovered, ...canonicalRepairs, "/university/sri-lanka/cutoff-guide"];
const sitemap = await fetch(base + "/sitemap.xml");
assert.equal(sitemap.status, 200);
const xml = await sitemap.text();
for (const path of pages) {
  const response = await fetch(base + path, { redirect: "manual" });
  assert.equal(response.status, 200, path + " must return 200");
  const html = await response.text();
  const canonicalTags = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/gi)];
  assert.equal(canonicalTags.length, 1, path + " must have exactly one canonical");
  assert.ok(canonicalTags[0][0].includes('href="' + canonicalOrigin + path + '"'), path + " has incorrect canonical");
  assert.ok(!/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html), path + " must be indexable");
  assert.ok(!/noindex/i.test(response.headers.get("x-robots-tag") || ""), path + " must not have a noindex header");
  assert.ok(xml.includes("<loc>" + canonicalOrigin + path + "</loc>"), path + " missing from sitemap");
}
const catalogue = await fetch(base + "/software");
assert.equal(catalogue.status, 200);
const catalogueHtml = await catalogue.text();
for (const route of recovered) assert.ok(catalogueHtml.includes('href="' + route + '"'), route + " missing from catalogue");
for (const [guide, profile] of [["/best/slack-alternatives-small-teams", recovered[0]], ["/best/clickup-vs-monday", recovered[1]], ["/best/web-hosting", recovered[2]]]) {
  const response = await fetch(base + guide);
  assert.equal(response.status, 200, guide);
  assert.ok((await response.text()).includes('href="' + profile + '"'), guide + " missing profile link");
}
const unknown = await fetch(base + "/software/seo-regression-nonexistent-slug", { redirect: "manual" });
assert.equal(unknown.status, 404, "unknown software must remain a real 404");
console.log("SEO regression checks passed: recovered profiles, canonical pages, cutoff guide, catalogue, guide links, sitemap, and unknown route.");
