import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { afterEach, test } from "node:test";

// Resolve the "@/" alias so the real server action runs here.
registerHooks({
  resolve: (id, ctx, next) => next(id.startsWith("@/") ? new URL(`../${id.slice(2)}.ts`, import.meta.url).href : id, ctx),
});
const { sendApplication } = await import("../app/apply/actions.ts");

const good = { goal: "build", days: "3", experience: "new", blocker: "Consistency", offer: "unsure", start: "now", name: "Test", email: "t@example.com", adult: true };
const realFetch = globalThis.fetch;
const keys = { RESEND_API_KEY: "test", APPLICATION_TO: "coach@example.com", APPLICATION_FROM: "site@example.com" };
afterEach(() => {
  globalThis.fetch = realFetch;
  for (const k of [...Object.keys(keys), "NEXT_PUBLIC_SITE_LIVE"]) delete process.env[k];
});

test("without keys it says preview, and on the live site it says failed", async () => {
  assert.equal((await sendApplication(good)).status, "preview");
  process.env.NEXT_PUBLIC_SITE_LIVE = "true";
  assert.equal((await sendApplication(good)).status, "failed");
});

test("sends one email to Carter, with the applicant as reply-to", async () => {
  Object.assign(process.env, keys);
  const calls: { to: string; reply_to: string }[] = [];
  globalThis.fetch = (async (_: string, init: RequestInit) => (calls.push(JSON.parse(String(init.body))), new Response("{}"))) as typeof fetch;
  assert.equal((await sendApplication(good)).status, "sent");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].to, "coach@example.com");
  assert.equal(calls[0].reply_to, "t@example.com");
  await sendApplication({ ...good, website: "spam" });
  assert.equal(calls.length, 1, "bots are ignored");
});

test("reports a failure when the email service refuses or is down", async () => {
  Object.assign(process.env, keys);
  globalThis.fetch = (async () => new Response("", { status: 500 })) as typeof fetch;
  assert.equal((await sendApplication(good)).status, "failed");
  globalThis.fetch = (async () => { throw new Error("down"); }) as typeof fetch;
  assert.equal((await sendApplication(good)).status, "failed");
});
