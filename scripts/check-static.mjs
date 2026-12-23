import assert from "node:assert/strict";
import {existsSync, readFileSync} from "node:fs";
const read = p => readFileSync(new URL("../out/" + p, import.meta.url), "utf8");
const html = read("index.html");
assert.match(html, /<html lang="en-IN"/);
assert.match(html, /<title>Dr\. Soumik Sengupta/);
assert.match(html, /name="description"/);
assert.match(html, /name="robots" content="noindex, nofollow"/);
assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
for (const id of ["home","about","academic","research","consultation","main-content"]) {
  assert.ok(html.includes(`id="${id}"`), `Missing anchor ${id}`);
}
assert.ok(html.includes('href="tel:+918486483479"'));
assert.ok(html.includes('src="/assam-landscape.webp"'));
assert.ok(existsSync(new URL("../out/assam-landscape.webp", import.meta.url)));
assert.ok(!html.includes('rel="canonical"'), "Unexpected canonical on private draft");
assert.ok(!read("robots.txt").includes("Sitemap:"));
assert.ok(!read("sitemap.xml").includes("<loc>"));
const schema=html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
assert.ok(schema);
assert.equal(JSON.parse(schema[1]).name,"Dr. Soumik Sengupta");
assert.equal(JSON.parse(schema[1])["@type"],"Person");
console.log("Static export: metadata, anchors, structured data, contact link, local image and draft indexing safeguards passed.");
