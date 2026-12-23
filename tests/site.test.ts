import assert from "node:assert/strict";
import { test } from "node:test";
import { applicationEmail, checkApplication } from "../lib/application.ts";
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
