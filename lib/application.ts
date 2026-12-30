import { offers } from "../content/site.ts";

export type Question = {
  id: "goal" | "days" | "experience" | "blocker" | "offer" | "start";
  title: string;
  hint?: string;
  options?: { value: string; label: string }[];
};

export const questions: Question[] = [
  {
    id: "goal",
    title: "What do you want most?",
    options: [
      { value: "build", label: "Build muscle" },
      { value: "lean", label: "Get lean" },
      { value: "stage", label: "Step on stage" },
    ],
  },
  {
    id: "days",
    title: "How many days can you train?",
    hint: "Go with a normal week, not your best one.",
    options: ["3", "4", "5", "6"].map((d) => ({ value: d, label: `${d} days` })),
  },
  {
    id: "experience",
    title: "How long have you been lifting?",
    options: [
      { value: "new", label: "Less than a year" },
      { value: "1-3", label: "1 to 3 years" },
      { value: "3-plus", label: "More than 3 years" },
      { value: "competed", label: "I have competed" },
    ],
  },
  {
    id: "blocker",
    title: "What has been holding you back?",
    hint: "A sentence or two is plenty. Please leave out medical details.",
  },
  {
    id: "offer",
    title: "Which one sounds like you?",
    options: [
      ...offers.map((o) => ({ value: o.id, label: o.name })),
      { value: "unsure", label: "Not sure yet" },
    ],
  },
  {
    id: "start",
    title: "When do you want to start?",
    options: [
      { value: "now", label: "Right away" },
      { value: "month", label: "Within a month" },
      { value: "later", label: "Just looking for now" },
    ],
  },
];

export type Application = Record<Question["id"], string> & {
  name: string;
  email: string;
  instagram: string;
  adult: boolean;
};

export type Checked =
  | { ok: true; value: Application }
  | { ok: false; field: string; message: string };

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Runs on the server. Nothing from the browser is trusted before this. */
export function checkApplication(raw: unknown): Checked {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const out = {} as Application;
  for (const q of questions) {
    const v = text(r[q.id], 1000);
    if (q.options ? !q.options.some((o) => o.value === v) : v.length < 3)
      return { ok: false, field: q.id, message: `Please answer: ${q.title}` };
    out[q.id] = v;
  }
  // One line only, so nothing can slip into an email header.
  out.name = text(r.name, 80).replace(/[\r\n]+/g, " ");
  if (!out.name) return { ok: false, field: "name", message: "Please add your name." };
  out.email = text(r.email, 254);
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(out.email))
    return { ok: false, field: "email", message: "That email address does not look right." };
  out.instagram = text(r.instagram, 31).replace(/^@/, "");
  if (out.instagram && !/^[\w.]{1,30}$/.test(out.instagram))
    return { ok: false, field: "instagram", message: "That Instagram handle does not look right." };
  if (r.adult !== true) return { ok: false, field: "adult", message: "You need to be 18 or over to apply." };
  out.adult = true;
  return { ok: true, value: out };
}

export function applicationEmail(a: Application): string {
  const lines = questions.map((q) => {
    const label = q.options?.find((o) => o.value === a[q.id])?.label ?? a[q.id];
    return `${q.title}\n${label}`;
  });
  return [
    `Name: ${a.name}`,
    `Email: ${a.email}`,
    `Instagram: ${a.instagram ? `@${a.instagram}` : "not given"}`,
    "",
    lines.join("\n\n"),
  ].join("\n");
}
