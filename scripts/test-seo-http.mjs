import assert from "node:assert/strict";
const base = process.env.STACKPICK_TEST_URL || "http://127.0.0.1:3010";
const canonicalOrigin = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.stackpick.tech").replace(/\/$/, "");
const recovered = ["/software/slack","/software/monday","/software/vercel","/software/activecampaign","/software/airtable","/software/brevo","/software/calendly","/software/canva","/software/docker","/software/helpscout","/software/intercom","/software/mailchimp","/software/make","/software/microsoft-365","/software/miro","/software/resend","/software/sentry","/software/supabase","/software/webflow","/software/zapier"];
const canonicalRepairs = ["/comparisons", "/best/cloud-storage", "/best/track-business-expenses-without-spreadsheets", "/best/free-project-management-software"];
const optimized = ["/best/password-managers", "/best/appointment-scheduling-software-pricing", "/best/github-tools-for-developers"];
const pages = [...recovered, ...canonicalRepairs, ...optimized, "/university/sri-lanka/cutoff-guide"];
const sitemap = await fetch(base + "/sitemap.xml");
assert.equal(sitemap.status, 200);
const xml = await sitemap.text();
assert.equal(new Set(recovered).size, 20, "all 20 recovered URLs must be unique");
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
for (const [guide, profile] of [["/best/slack-alternatives-small-teams","/software/slack"],["/best/clickup-vs-monday","/software/monday"],["/best/web-hosting","/software/vercel"],["/best/email-marketing-software","/software/activecampaign"],["/best/project-management-software","/software/airtable"],["/best/mailchimp-vs-brevo","/software/brevo"],["/best/appointment-scheduling-software","/software/calendly"],["/best/canva-vs-adobe-express","/software/canva"],["/best/devops-tools-small-teams","/software/docker"],["/best/help-desk-software","/software/helpscout"],["/best/live-chat-software","/software/intercom"],["/best/mailchimp-vs-brevo","/software/mailchimp"],["/best/n8n-vs-make-vs-zapier","/software/make"],["/best/business-email-hosting","/software/microsoft-365"],["/best/project-management-software","/software/miro"],["/best/email-marketing-software","/software/resend"],["/best/devops-tools-small-teams","/software/sentry"],["/best/devops-tools-small-teams","/software/supabase"],["/best/website-builders","/software/webflow"],["/best/n8n-vs-make-vs-zapier","/software/zapier"]]) {
  const response = await fetch(base + guide);
  assert.equal(response.status, 200, guide);
  assert.ok((await response.text()).includes('href="' + profile + '"'), guide + " missing profile link");
}
for (const [route, markers] of [
  [optimized[0], ["Personal, family and business vaults", "Official family plans", "Quick answer"]],
  [optimized[1], ["Example monthly costs", "$55/mo", "/software/calendly"]],
  [optimized[2], ["GitHub Free vs paid plans", "GitHub Actions", "Quick answer"]],
]) {
  const html = await (await fetch(base + route)).text();
  for (const marker of markers) assert.ok(html.includes(marker), route + " missing search-intent section: " + marker);
}
const unknown = await fetch(base + "/software/seo-regression-nonexistent-slug", { redirect: "manual" });
assert.equal(unknown.status, 404, "unknown software must remain a real 404");
console.log("SEO regression checks passed: recovered profiles, canonical pages, cutoff guide, catalogue, guide links, sitemap, and unknown route.");
