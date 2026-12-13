// Run with Node 18+ against a public production or preview URL.
import assert from "node:assert/strict";
const base = (process.argv[2] || "https://www.akashpanchal.com").replace(/\/$/, "");
const canonical = "https://www.akashpanchal.com";
async function get(path) {
  const r = await fetch(base + path);
  assert.equal(r.status, 200, path + ": expected HTTP 200");
  return r;
}
for (const path of ["/", "/bots", "/skills", "/projects", "/work-with-me", "/articles", "/tutorials", "/harness", "/building-evercall"]) {
  const html = await (await get(path)).text();
  assert.ok(html.includes('rel="canonical"'), path + ": missing canonical");
  assert.ok(html.includes(canonical + path), path + ": canonical host/path missing");
  assert.ok(html.includes('application/ld+json'), path + ": missing structured data");
  assert.ok(html.includes('og:image'), path + ": missing social image");
}
for (const kind of ["bots", "skills", "projects"]) {
  const r = await get("/" + kind + ".md");
  assert.match(r.headers.get("content-type") || "", /text\/markdown/);
  assert.ok((r.headers.get("link") || "").includes(canonical + "/" + kind));
  assert.ok((await r.text()).includes("## "));
}
const homeHtml = await (await get("/")).text();
for (const company of ["Salesforce", "Amazon", "McAfee", "Broadcom Limited"]) {
  assert.equal(homeHtml.split('data-employer="' + company + '"').length - 1, 1, "Expected one company entry: " + company);
}
assert.equal(homeHtml.split('data-career-role="').length - 1, 7, "Keep all seven role details in server-rendered HTML");
assert.ok(homeHtml.includes("Selected Marketing Cloud achievements"), "Missing career outcome strip");
assert.ok(homeHtml.includes("career-highlight") && homeHtml.includes("career-keyword"), "Missing career text emphasis");
const salesforceDetails = homeHtml.match(/<details[^>]*data-employer="Salesforce"[^>]*>/)?.[0];
assert.ok(salesforceDetails && /\bopen(?:=""|\s|>)/.test(salesforceDetails), "Salesforce should be expanded initially");
const workHtml = await (await get("/work-with-me")).text();
for (const label of ["Voice call flow", "Agent execution trace", "Context budget", "Typed tool call", "Model routing policy"]) assert.ok(workHtml.includes(label), "Missing service example: " + label);
const oldPdf = await fetch(base + "/CV.pdf", { redirect: "manual" });
assert.ok([404, 410].includes(oldPdf.status), "Old résumé should not be served");
const servicesMd = await get("/work-with-me.md");
assert.match(servicesMd.headers.get("content-type") || "", /text\/markdown/);
assert.ok((servicesMd.headers.get("link") || "").includes(canonical + "/work-with-me"));
const serviceText = await servicesMd.text();
for (const label of ["Voice AI agents", "Agent harness engineering", "Context & token optimization", "Skills, tools & MCP", "Model routing & reliability", "How to inquire", "Contact:", "Related resources"]) assert.ok(serviceText.includes(label), "Missing service Markdown content: " + label);
assert.ok(workHtml.includes("/work-with-me.md"), "Missing visible Markdown discovery link");
assert.match(await (await get("/llms.txt")).text(), /work-with-me\.md/);
assert.match((await get("/og/work")).headers.get("content-type") || "", /image\/png/);
const profile = await (await get("/profile.json")).json();
assert.ok(!profile.representations.resume && profile.paid_engagements.services.length === 5);
assert.equal(profile.experience.length, 7, "Preserve the seven individual career roles in JSON");
assert.ok(!("indicative_budget_usd" in profile.paid_engagements));
assert.equal(profile.paid_engagements.markdown, canonical + "/work-with-me.md");
for (const service of profile.paid_engagements.services) assert.ok(service.url && service.evidence_url && service.proposed_deliverable && service.technologies.length);
for (const path of ["/work-with-me", "/work-with-me.md", "/about.md", "/profile.json", "/llms.txt"]) {
  assert.ok(!/US\$3,000|Indicative implementation sprint budget|indicative_budget_usd/.test(await (await get(path)).text()), path + ": public pricing remains");
}
for (const path of ["/", "/about.md", "/llms.txt", "/profile.json"]) {
  assert.ok(!(await (await get(path)).text()).includes("/CV.pdf"), path + ": stale résumé link");
}
const catalog = await (await get("/catalog.json")).json();
assert.equal(catalog.catalogs.length, 3);
assert.equal(catalog.work_with_me.markdown, canonical + "/work-with-me.md");
const bots = catalog.catalogs.find(x => x.kind === "bots").entries;
for (const bot of bots) if (bot.status !== "published") assert.ok(!bot.installUrl);
const skills = await (await get("/.well-known/agent-skills/index.json")).json();
assert.ok(skills.skills.length > 0 && skills.skills.every(x => x.source && x.installCommand));
assert.match(await (await get("/robots.txt")).text(), /OAI-SearchBot/);
assert.match(await (await get("/llms.txt")).text(), /skills\.md/);
assert.match((await get("/og/home")).headers.get("content-type") || "", /image\/png/);
const sitemap = await (await get("/sitemap.xml")).text();
assert.ok(sitemap.includes(canonical + "/skills"));
assert.ok(sitemap.includes(canonical + "/work-with-me"));
assert.ok(!sitemap.includes("<loc>" + canonical + "/skills.md"));
console.log("Discovery smoke checks passed for " + base);
