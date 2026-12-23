"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { brand } from "@/content/site";
import { Letters } from "./ui";

const nav = [
  ["/coaching", "Coaching"],
  ["/results", "Results"],
  ["/about", "About"],
] as const;

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);
  // The phone Apply bar waits until the hero's own button has scrolled away.
  useEffect(() => {
    const mark = () => document.body.classList.toggle("scrolled", scrollY > innerHeight * 0.7);
    mark();
    addEventListener("scroll", mark, { passive: true });
    return () => removeEventListener("scroll", mark);
  }, []);
  if (path === "/links") return null;
  return (
      <header className="top">
        <Link href="/" className="mark" aria-label={`${brand.name}, home`}>
          <Letters />
          <span>
            Carter Blaise
            <br />
            Coaching
          </span>
        </Link>
        <nav id="menu" className={open ? "open" : ""} aria-label="Main">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        {path !== "/apply" && (
          <Link href="/apply" className="btn small">
            Apply
          </Link>
        )}
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        {path !== "/apply" && (
          <Link href="/apply" className="dock">
            Apply for coaching
          </Link>
        )}
      </header>
  );
}
