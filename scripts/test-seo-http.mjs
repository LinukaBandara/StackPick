import assert from "node:assert/strict";
const base = process.env.STACKPICK_TEST_URL || "http://127.0.0.1:3010";
const canonicalOrigin = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.stackpick.tech").replace(/\/$/, "");
const recovered = ["/software/slack","/software/monday","/software/vercel","/software/activecampaign","/software/airtable","/software/brevo","/software/calendly","/software/canva","/software/docker","/software/helpscout","/software/intercom","/software/mailchimp","/software/make","/software/microsoft-365","/software/miro","/software/resend","/software/sentry","/software/supabase","/software/webflow","/software/zapier","/software/zendesk"];
const canonicalRepairs = ["/comparisons", "/best/cloud-storage", "/best/track-business-expenses-without-spreadsheets", "/best/free-project-management-software"];
const optimized = ["/best/password-managers", "/best/appointment-scheduling-software-pricing", "/best/github-tools-for-developers", "/best/esignature-software", "/best/expense-management-software-pricing", "/best/ai-meeting-assistant-pricing", "/best/free-crm-without-credit-card"];
const pages = [...recovered, ...canonicalRepairs, ...optimized, "/university/sri-lanka/cutoff-guide", "/university/sri-lanka/degrees-after-al", "/university/sri-lanka", "/university/sri-lanka/find", "/university/sri-lanka/courses", "/university/sri-lanka/requirements", "/university/sri-lanka/guide", "/university/international"];
const sitemap = await fetch(base + "/sitemap.xml");
assert.equal(sitemap.status, 200);
const xml = await sitemap.text();
assert.equal(new Set(recovered).size, 21, "all 21 recovered URLs must be unique");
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
for (const [guide, profile] of [["/best/slack-alternatives-small-teams","/software/slack"],["/best/clickup-vs-monday","/software/monday"],["/best/web-hosting","/software/vercel"],["/best/email-marketing-software","/software/activecampaign"],["/best/project-management-software","/software/airtable"],["/best/mailchimp-vs-brevo","/software/brevo"],["/best/appointment-scheduling-software","/software/calendly"],["/best/canva-vs-adobe-express","/software/canva"],["/best/devops-tools-small-teams","/software/docker"],["/best/help-desk-software","/software/helpscout"],["/best/help-desk-software","/software/zendesk"],["/best/live-chat-software","/software/intercom"],["/best/mailchimp-vs-brevo","/software/mailchimp"],["/best/n8n-vs-make-vs-zapier","/software/make"],["/best/business-email-hosting","/software/microsoft-365"],["/best/project-management-software","/software/miro"],["/best/email-marketing-software","/software/resend"],["/best/devops-tools-small-teams","/software/sentry"],["/best/devops-tools-small-teams","/software/supabase"],["/best/website-builders","/software/webflow"],["/best/n8n-vs-make-vs-zapier","/software/zapier"]]) {
  const response = await fetch(base + guide);
  assert.equal(response.status, 200, guide);
  assert.ok((await response.text()).includes('href="' + profile + '"'), guide + " missing profile link");
}
for (const [route, markers] of [
  [optimized[0], ["Personal, family and business vaults", "Official family plans", "Quick answer"]],
  [optimized[1], ["Example monthly costs", "$55/mo", "/software/calendly"]],
  [optimized[2], ["GitHub Free vs paid plans", "GitHub Actions", "Quick answer"]],
  [optimized[3], ["Free e-signature allowances for a startup", "SignWell"]],
  [optimized[4], ["Compare the monthly bill", "Expensify"]],
  [optimized[5], ["Example cost for five paid seats", "Privacy, consent and data portability"]],
  [optimized[6], ["Which free CRM options explicitly say no card?", "HubSpot"]],
  ["/university/sri-lanka/degrees-after-al", ["Explore the six A/L streams", "Official sources"]],
  ["/software/zendesk", ["Ticket status and lifecycle management", "Trial only", "Zendesk ticket lifecycle"]],
  ["/best/help-desk-software", ["Add a handoff and reopened-ticket test"]],
  ["/best/mailchimp-vs-mailerlite", ["Example: a newsletter with 150 subscribers"]],
  ["/best/online-form-builder-pricing", ["Worked example: estimate monthly form capacity"]],
  ["/best/inventory-management-software", ["A stock reconciliation test you can repeat"]],
  ["/best/business-email-hosting", ["Business email migration: a practical acceptance test", "not automatically end-to-end encrypted"]],
  ["/best/project-management-software", ["Test every tool with the same sample project", "/software/monday", "/software/asana", "/software/clickup"]],
  ["/best/appointment-scheduling-software", ["A booking conflict and cancellation test"]],
  ["/university/sri-lanka/guide", ["Your personal degree research checklist", "/university/sri-lanka/planner"]],
]) {
  const html = await (await fetch(base + route)).text();
  for (const marker of markers) assert.ok(html.includes(marker), route + " missing search-intent section: " + marker);
}
const unknown = await fetch(base + "/software/seo-regression-nonexistent-slug", { redirect: "manual" });
assert.equal(unknown.status, 404, "unknown software must remain a real 404");
console.log("SEO regression checks passed: recovered profiles, canonical pages, cutoff guide, catalogue, guide links, sitemap, and unknown route.");

// Every advertised URL must be reachable, indexable and self-canonical.
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]));
assert.ok(urls.length >= 200, "sitemap unexpectedly shrank");
assert.equal(new Set(urls.map(u => u.href)).size, urls.length, "duplicate sitemap URLs");
for (let i = 0; i < urls.length; i += 8) {
  await Promise.all(urls.slice(i, i + 8).map(async url => {
    assert.equal(url.origin, canonicalOrigin, "unexpected sitemap origin");
    assert.equal(url.search, "", "parameter URL in sitemap");
    const response = await fetch(base + url.pathname, { redirect: "manual" });
    assert.equal(response.status, 200, url.pathname);
    const html = await response.text();
    const tags = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/gi)];
    assert.equal(tags.length, 1, url.pathname + " canonical count");
    const href = tags[0][0].match(/href="([^"]+)"/)?.[1];
    assert.ok(href, url.pathname + " canonical href");
    assert.equal(new URL(href).href, url.href, url.pathname + " canonical mismatch");
    assert.doesNotMatch(html, /<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i, url.pathname);
    assert.doesNotMatch(response.headers.get("x-robots-tag") || "", /noindex/i, url.pathname);
  }));
}
const robots = await (await fetch(base + "/robots.txt")).text();
assert.ok(robots.includes(canonicalOrigin + "/sitemap.xml"), "robots sitemap missing");
for (const path of ["/university/sri-lanka/shortlist", "/university/sri-lanka/history", "/university/sri-lanka/z-score", "/university/sri-lanka/cutoffs"]) {
  assert.ok(!urls.some(u => u.pathname === path), path + " must stay out of sitemap");
}
for (const path of ["/university/sri-lanka", "/university/sri-lanka/find", "/university/sri-lanka/courses", "/university/sri-lanka/requirements"]) {
  const html = await (await fetch(base + path)).text();
  assert.ok(html.includes('href="/university/sri-lanka/degrees-after-al"'), path + " missing degree guide link");
  assert.ok(!html.includes("districtCutoffs"), path + " exposes private cutoff data");
}
console.log("Full sitemap crawl passed: " + urls.length + " unique indexable canonical routes.");
