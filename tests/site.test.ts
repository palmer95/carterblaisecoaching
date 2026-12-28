import { globSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { applicationEmail, checkApplication } from "../lib/application.ts";
import { bend, drawPath, readPath } from "../lib/flex.ts";
import { canonical, listed, pages } from "../lib/seo.ts";
import { dayOptions, goals, sampleWeek, toDays } from "../lib/week.ts";

const good = {
  goal: "lean", days: "4", experience: "1-3", blocker: "I stall every spring.",
  offer: "coaching", start: "now", name: "Test Person", email: "test@example.com",
  instagram: "@test.person", adult: true,
};

test("accepts a complete application and tidies the handle", () => {
  const r = checkApplication(good);
  assert.ok(r.ok);
  assert.equal(r.value.instagram, "test.person");
  assert.match(applicationEmail(r.value), /Get lean/);
});

test("rejects bad or missing answers and names the field", () => {
  const cases: [string, unknown][] = [
    ["goal", "hack"], ["days", "9"], ["blocker", ""], ["name", "  "],
    ["email", "nope"], ["email", "a@b.co,c@d.co"], ["instagram", "a b"], ["adult", "true"],
  ];
  for (const [field, value] of cases) {
    const r = checkApplication({ ...good, [field]: value });
    assert.ok(!r.ok && r.field === field, field);
  }
  for (const junk of [null, 1, "x", []]) assert.equal(checkApplication(junk).ok, false);
});

test("strips line breaks from the name", () => {
  const r = checkApplication({ ...good, name: "A\r\nBcc: x@example.com" });
  assert.ok(r.ok && !/[\r\n]/.test(r.value.name));
});

test("every sample week has seven days and the right number of lifting days", () => {
  for (const g of goals)
    for (const d of dayOptions) {
      const w = sampleWeek(g.id, d);
      assert.equal(w.length, 7);
      assert.equal(w.filter((s) => s.kind === "lift").length, d);
      assert.equal(w[6].kind, "rest");
    }
  assert.equal(toDays("7"), null);
  assert.equal(toDays("5"), 5);
});

test("the flex lifts both biceps and leaves the head and resting pose alone", () => {
  const near = ([x, y]: number[], [a, b]: number[]) => Math.hypot(x - a, y - b) < 0.01;
  for (const [x, y] of [[345, 395], [1227, 425], [420, 170], [700, 960]]) assert.ok(near(bend(x, y, 0, 80), [x, y]));
  for (const [x, y] of [[345, 395], [1227, 425]]) assert.ok(bend(x, y, 1, 80)[1] < y - 60);
  for (const [x, y] of [[570, 200], [940, 200], [800, 103]]) assert.ok(near(bend(x, y, 1.14, 92), [x, y]));
  const art = readFileSync("public/brand/figure.svg", "utf8");
  for (const [, d] of art.matchAll(/ d="([^"]*)"/g)) assert.doesNotMatch(drawPath(readPath(d), 1, 92), /NaN/);
});

test("every page is in the search list, with its own title and description", () => {
  const routes = globSync("app/**/page.tsx").map((f) => f.replace(/^app/, "").replace(/\/page\.tsx$/, "") || "/");
  assert.deepEqual(routes.sort(), Object.keys(pages).sort());
  const all = Object.values(pages);
  assert.equal(new Set(all.map((p) => p.title)).size, all.length);
  assert.equal(new Set(all.map((p) => p.description)).size, all.length);
  for (const p of all) assert.ok(p.description.length <= 160 && !p.description.includes("\u2014"), p.description);
  assert.ok(!listed.includes("/links") && canonical("/about").endsWith(".com/about"));
});
