/** Reads a running site the way a search engine does, with no JavaScript. Usage: npm run seo -- https://example.com */
import { isLive } from "../content/site.ts";
import { canonical, listed, pages, type Path } from "../lib/seo.ts";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
// Checking the real domain means it should be open to search. Anywhere else, it follows the setting.
const open = isLive || canonical("/").startsWith(base + "/");
const problems: string[] = [];
const need = (ok: unknown, what: string) => { if (!ok) problems.push(what); };
const get = (path: string) => fetch(base + path, { redirect: "manual" });
const decode = (s = "") => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const grab = (html: string, re: RegExp) => decode(html.match(re)?.[1]);
const bare = (url: string) => url.replace(/\/$/, "");

await Promise.all((Object.keys(pages) as Path[]).map(async (path) => {
  const res = await get(path), html = await res.text();
  const is = (ok: unknown, what: string) => need(ok, `${path}: ${what}`);
  const title = grab(html, /<title>([^<]*)/), description = grab(html, /<meta name="description" content="([^"]*)/);
  const og = (name: string) => grab(html, new RegExp(`<meta property="og:${name}" content="([^"]*)`));
  is(res.status === 200, `status ${res.status}`);
  is(html.match(/rel="canonical"/g)?.length === 1 && bare(grab(html, /<link rel="canonical" href="([^"]*)/)) === bare(canonical(path)), "wrong canonical");
  is(title.includes(pages[path].title) && title.split("Carter Blaise Coaching").length === 2, `title "${title}"`);
  is(description === pages[path].description, "wrong description");
  is(og("title") === title && og("description") === description && bare(og("url")) === bare(canonical(path)), "link preview does not match the page");
  is((await fetch(og("image"), { method: "HEAD" }).catch(() => null))?.ok, `share image does not load: ${og("image")}`);
  is(html.match(/<h1/g)?.length === 1, "needs exactly one h1");
  const words = grab(html, /<main[^>]*>([\s\S]*)<\/main>/).replace(/<script[\s\S]*?<\/script>|<[^>]+>/g, " ").split(/\s+/).length;
  is(words > 10, `only ${words} words in the raw HTML`);
  const data = [...html.matchAll(/application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])["@graph"]);
  is(data.length > 0 === ["/", "/coaching", "/about"].includes(path), "structured data");
  const hidden = /<meta name="robots" content="[^"]*noindex/.test(html);
  is(hidden === (!open || !listed.includes(path)), hidden ? "hidden from search" : "open to search");
  is(open || res.headers.get("x-robots-tag")?.includes("noindex"), "draft header missing");
  console.log(`${path.padEnd(10)} ${res.status} ${String(words).padStart(4)} words  ${data.map((d) => d["@type"]).join(", ")}`);
}));

const lost = await get("/nonexistent-test-page"), lostHtml = await lost.text();
need(lost.status === 404 && lostHtml.includes("noindex") && !lostHtml.includes('rel="canonical"'), `unknown page: ${lost.status}, noindex and no canonical expected`);
const locs = [...(await (await get("/sitemap.xml")).text()).matchAll(/<loc>([^<]*)/g)].map((m) => bare(m[1]));
need(locs.join() === listed.map((p) => bare(canonical(p))).join(), "sitemap does not match the page list");
need(!(await (await get("/robots.txt")).text()).includes("Disallow: /"), "robots.txt blocks crawlers");

console.log(problems.length ? `\n${problems.length} problems:\n  ${problems.join("\n  ")}` : `\nAll good. This site is ${open ? "open to search" : "hidden from search"}.`);
process.exitCode = problems.length ? 1 : 0;
