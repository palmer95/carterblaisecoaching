"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { sendApplication } from "@/app/apply/actions";
import { brand } from "@/content/site";
import { questions } from "@/lib/application";

const total = questions.length + 1;

export function ApplyForm({ start }: { start: Record<string, string> }) {
  const [answers, setAnswers] = useState(start);
  // Skip what the week builder already answered.
  const [step, setStep] = useState(() => (start.goal && start.days ? 2 : 0));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<"" | "sent" | "preview">("");
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) return;
    title.current?.focus({ preventScroll: true });
    scrollTo(0, 0);
  }, [step, done]);

  const go = (n: number) => {
    moved.current = true;
    setError("");
    setStep(n);
  };
  const answer = (id: string, value: string) => setAnswers((a) => ({ ...a, [id]: value }));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const contact = {
      name: String(f.get("name")),
      email: String(f.get("email")),
      instagram: String(f.get("instagram")),
      adult: f.get("adult") === "on",
      website: String(f.get("website")),
    };
    setBusy(true);
    setError("");
    try {
      const r = await sendApplication({ ...answers, ...contact });
      if (r.status === "sent" || r.status === "preview") {
        moved.current = true;
        setDone(r.status);
      } else if (r.status === "invalid") {
        const at = questions.findIndex((q) => q.id === r.field);
        if (at >= 0) go(at);
        setError(r.message);
      } else setError(`That did not send. Please try again, or message @${brand.instagram} on Instagram.`);
    } catch {
      setError("That did not send. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (done)
    return (
      <div className="apply">
        <div className="meter" aria-hidden="true">{Array.from({ length: total }, (_, i) => <i key={i} className="on" />)}</div>
        <div className="ask">
          <h1 ref={title} tabIndex={-1}>{done === "sent" ? "First rep done." : "It works. Nothing was sent."}</h1>
          <p className="lead">
            {done === "sent"
              ? "Carter has your application and will reply by email."
              : "This is a preview of the site, so your answers were not sent or saved. Once Carter's email is connected, they will go straight to him."}
          </p>
          <Link className="btn" href="/">Back to the site</Link>
        </div>
      </div>
    );

  const q = questions[step];
  return (
    <div className="apply">
      <div className="meter" role="progressbar" aria-label="Progress" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1}>
        {Array.from({ length: total }, (_, i) => <i key={i} className={i <= step ? "on" : ""} />)}
      </div>
      {q ? (
        <div className="ask">
          <h1 ref={title} tabIndex={-1}>{q.title}</h1>
          {q.hint && <p className="lead">{q.hint}</p>}
          {error && <p className="error" role="alert">{error}</p>}
          {q.options ? (
            <div className="choices">
              {q.options.map((o) => (
                <button key={o.value} type="button" aria-pressed={answers[q.id] === o.value} onClick={() => { answer(q.id, o.value); go(step + 1); }}>
                  {o.label}
                </button>
              ))}
            </div>
          ) : (
            <form className="ask-text" onSubmit={(e) => { e.preventDefault(); if ((answers[q.id] ?? "").trim().length < 3) setError("A few words is enough."); else go(step + 1); }}>
              <textarea aria-label={q.title} maxLength={1000} value={answers[q.id] ?? ""} onChange={(e) => answer(q.id, e.target.value)} />
              <button className="btn">Next</button>
            </form>
          )}
          {step > 0 && <div className="row"><button type="button" className="quiet" onClick={() => go(step - 1)}>Back</button></div>}
        </div>
      ) : (
        <form className="ask" onSubmit={submit}>
          <h1 ref={title} tabIndex={-1}>Where should Carter reply?</h1>
          {error && <p className="error" role="alert">{error}</p>}
          <label>Name<input name="name" autoComplete="name" maxLength={80} required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
          <label>Instagram (optional)<input name="instagram" autoCapitalize="none" autoCorrect="off" maxLength={31} placeholder="@" /></label>
          <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <label className="tick"><input type="checkbox" name="adult" required /><span>I am 18 or over, and Carter can contact me about this application. See our <Link href="/privacy" target="_blank">privacy page</Link>.</span></label>
          <div className="row">
            <button className="btn" disabled={busy}>{busy ? "Sending" : "Send application"}</button>
            <button type="button" className="quiet" onClick={() => go(step - 1)}>Back</button>
          </div>
        </form>
      )}
    </div>
  );
}
