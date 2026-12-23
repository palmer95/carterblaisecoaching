"use client";
import { useEffect, useRef, useState } from "react";

const lines = ["Tap for a rep", "Light weight", "Keep going", "Now we are talking", "Halfway", "Do not stop", "Two more", "One more", "Last one", "That is a set. Rest up."];

/** Carter's figure in front of Miami arches. Tap it and he flexes. */
export function HeroStage() {
  const stage = useRef<HTMLDivElement>(null);
  const [reps, setReps] = useState(0);

  useEffect(() => {
    const el = stage.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, scrollY / innerHeight));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => (frame ||= requestAnimationFrame(paint));
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    };
    paint();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  const inSet = reps === 0 ? 0 : ((reps - 1) % 10) + 1;
  return (
    <div className="stage" ref={stage}>
      <div className="arches" aria-hidden="true">
        <i /><i /><i /><i />
      </div>
      <button className="figure" onClick={() => setReps(reps + 1)} aria-label="Flex. Adds one rep.">
        {/* The key restarts the flex on every tap. */}
        <img key={reps} className={reps ? "flex" : ""} src="/brand/figure.svg" width={1400} height={994} alt="" fetchPriority="high" />
      </button>
      <p className="reps" aria-live="polite">
        {inSet > 0 && <b>{inSet}</b>}
        {inSet === 0 ? lines[0] : lines[Math.max(1, inSet - 1)]}
      </p>
    </div>
  );
}
