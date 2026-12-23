"use server";
import { applicationEmail, checkApplication } from "@/lib/application";

export type Sent =
  | { status: "sent" | "preview" }
  | { status: "invalid"; field: string; message: string }
  | { status: "failed" };

export async function sendApplication(raw: unknown): Promise<Sent> {
  // Bots fill in every field, including the one people cannot see.
  if ((raw as { website?: unknown } | null)?.website) return { status: "sent" };

  const checked = checkApplication(raw);
  if (!checked.ok) return { status: "invalid", field: checked.field, message: checked.message };

  const { RESEND_API_KEY: key, APPLICATION_TO: to, APPLICATION_FROM: from } = process.env;
  if (!key || !to || !from) {
    // On the live site, a missing key must never look like success.
    return { status: process.env.NEXT_PUBLIC_SITE_LIVE === "true" ? "failed" : "preview" };
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: checked.value.email,
        subject: `New application: ${checked.value.name}`,
        text: applicationEmail(checked.value),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("Application email failed", res.status);
    return { status: res.ok ? "sent" : "failed" };
  } catch (e) {
    console.error("Application email failed", e instanceof Error ? e.name : "unknown");
    return { status: "failed" };
  }
}
