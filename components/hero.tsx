"use client";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { bicepsEdges, drawPath, readPath, REP, repAt } from "@/lib/flex";

const lines = ["Tap for a rep", "Light weight", "Keep going", "Now we are talking", "Halfway", "Do not stop", "Two more", "One more", "Last one", "That is a set. Rest up."];

/**
 * Swaps the figure's image for live artwork, and returns a function that plays one rep.
 * Until it loads, or if it can't, the plain image stays.
 */
function useFlex(stage: React.RefObject<HTMLDivElement | null>, holder: React.RefObject<HTMLSpanElement | null>) {
  const play = useRef<((rep: number) => void) | null>(null);

  useEffect(() => {
    let frame = 0, timer = 0, gone = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    (async () => {
      const res = await fetch("/brand/figure.svg");
      if (!res.ok) return;
      const svg = new DOMParser().parseFromString(await res.text(), "image/svg+xml").querySelector("svg");
      if (gone || !svg || !holder.current) return;
      svg.removeAttribute("aria-label");
      svg.setAttribute("aria-hidden", "true");
      svg.querySelector("title")?.remove();
      const parts = [...svg.querySelectorAll("path")].map((el) => ({ el, shape: readPath(el.getAttribute("d")!) }));
      const edges = bicepsEdges(parts[1].shape).map((shape) => {
        const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
        el.setAttribute("class", "edge");
        parts[0].el.parentNode!.append(el);
        return { el, shape };
      });

      let flex = 0;
      const draw = (to: number, pump: number) => {
        flex = to;
        for (const { el, shape } of [...parts, ...edges]) el.setAttribute("d", drawPath(shape, flex, pump));
        for (const { el } of edges) el.style.strokeWidth = String(Math.max(0, flex) * 9);
        stage.current?.style.setProperty("--pump", Math.max(0, flex).toFixed(3));
      };
      draw(0, 0);
      holder.current.replaceChildren(svg);

      play.current = (rep) => {
        cancelAnimationFrame(frame);
        clearTimeout(timer);
        const pump = 72 + rep * 2; // higher every rep
        const rest = rep < 10 ? rep * 0.03 : 0; // stays a little pumped until the set ends
        if (still.matches) {
          draw(1, pump);
          timer = window.setTimeout(() => draw(0, pump), 1200);
          return;
        }
        const from = flex, start = performance.now();
        const tick = (now: number) => {
          const ms = Math.max(0, now - start);
          draw(repAt(ms, from, rest), pump);
          if (ms < REP) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      };
      // One rep on his own, so people see that he moves.
      if (!still.matches) timer = window.setTimeout(() => scrollY < innerHeight / 2 && play.current?.(0), 1100);
    })().catch(() => {});
    return () => { gone = true; play.current = null; cancelAnimationFrame(frame); clearTimeout(timer); };
  }, [stage, holder]);

  return useCallback((rep: number) => play.current?.(rep), []);
}

/** Memoised, so counting reps never redraws over the live artwork. */
const Figure = memo(function Figure() {
  return <img src="/brand/figure.svg" width={1400} height={994} alt="" fetchPriority="high" />;
});

/** Carter's figure in front of Miami arches. Tap it and he flexes. */
export function HeroStage() {
  const stage = useRef<HTMLDivElement>(null);
  const holder = useRef<HTMLSpanElement>(null);
  const [reps, setReps] = useState(0);
  const flex = useFlex(stage, holder);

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
      <button className="figure" onClick={() => { setReps(reps + 1); flex((reps % 10) + 1); }} aria-label="Flex. Adds one rep.">
        <span ref={holder}><Figure /></span>
      </button>
      <p className="reps" aria-live="polite">
        {inSet > 0 && <b>{inSet}</b>}
        {inSet === 0 ? lines[0] : lines[Math.max(1, inSet - 1)]}
      </p>
    </div>
  );
}
