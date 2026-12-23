"use client";
import { useEffect, useRef, useState } from "react";

const steps = [
  { t: "Apply", d: "A few quick questions about your goal, your week and what has been in the way." },
  { t: "Get your plan", d: "Carter writes your training and nutrition around your life, not a template." },
  { t: "Put in the work", d: "You train. You log it. You message him when something feels off." },
  { t: "Check in, go again", d: "Every week the plan moves with you. That is where the progress lives." },
];
const plates = [
  { c: "var(--pink)", h: 250, w: 34 },
  { c: "var(--teal)", h: 250, w: 34 },
  { c: "var(--sky)", h: 250, w: 34 },
  { c: "#fff", h: 250, w: 34 },
];

/** Each step you scroll past loads a pair of 45s onto the bar. */
export function Barbell() {
  const ref = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(steps.length);

  useEffect(() => {
    const items = ref.current?.children;
    if (!items || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = () => {
      let n = 0;
      for (const li of items) if (li.getBoundingClientRect().top < innerHeight * 0.72) n++;
      setOn(n);
    };
    let f = 0;
    const onScroll = () => (f ||= requestAnimationFrame(() => ((f = 0), update())));
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(f);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="load">
      <div className="rack" aria-hidden="true">
        <p className="pounds">
          {45 + on * 90}
          <small>lb</small>
        </p>
        <svg viewBox="0 0 900 270">
          <rect x="20" y="127" width="860" height="16" rx="8" fill="#aeb6dc" />
          <rect x="262" y="118" width="14" height="34" rx="4" fill="#fff" />
          <rect x="624" y="118" width="14" height="34" rx="4" fill="#fff" />
          {plates.map((p, i) => {
            const y = 135 - p.h / 2;
            const off = i < on ? 0 : 300;
            return (
              <g key={i}>
                <g className="plate" style={{ transform: `translateX(${-off}px)`, opacity: off ? 0 : 1 }}>
                  <rect x={222 - i * 40} y={y} width={p.w} height={p.h} rx="9" fill={p.c} />
                  <rect x={222 - i * 40} y={y + 14} width="8" height={p.h - 28} rx="4" fill="#0e1240" opacity=".22" />
                </g>
                <g className="plate" style={{ transform: `translateX(${off}px)`, opacity: off ? 0 : 1 }}>
                  <rect x={644 + i * 40} y={y} width={p.w} height={p.h} rx="9" fill={p.c} />
                  <rect x={644 + i * 40 + p.w - 8} y={y + 14} width="8" height={p.h - 28} rx="4" fill="#0e1240" opacity=".22" />
                </g>
              </g>
            );
          })}
        </svg>
      </div>
      <ol className="steps" ref={ref}>
        {steps.map((s, i) => (
          <li key={s.t} className={i < on ? "on" : ""}>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
