// Run with Node 18+ against a public production or preview URL.
import assert from "node:assert/strict";
const base = (process.argv[2] || "https://www.akashpanchal.com").replace(/\/$/, "");
const canonical = "https://www.akashpanchal.com";
async function get(path) {
  const r = await fetch(base + path);
  assert.equal(r.status, 200, path + ": expected HTTP 200");
  return r;
}
for (const path of ["/", "/bots", "/skills", "/projects", "/articles", "/tutorials", "/harness", "/building-evercall"]) {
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
const catalog = await (await get("/catalog.json")).json();
assert.equal(catalog.catalogs.length, 3);
const bots = catalog.catalogs.find(x => x.kind === "bots").entries;
for (const bot of bots) if (bot.status !== "published") assert.ok(!bot.installUrl);
const skills = await (await get("/.well-known/agent-skills/index.json")).json();
assert.ok(skills.skills.length > 0 && skills.skills.every(x => x.source && x.installCommand));
assert.match(await (await get("/robots.txt")).text(), /OAI-SearchBot/);
assert.match(await (await get("/llms.txt")).text(), /skills\.md/);
assert.match((await get("/og/home")).headers.get("content-type") || "", /image\/png/);
const sitemap = await (await get("/sitemap.xml")).text();
assert.ok(sitemap.includes(canonical + "/skills"));
assert.ok(!sitemap.includes("<loc>" + canonical + "/skills.md"));
console.log("Discovery smoke checks passed for " + base);
