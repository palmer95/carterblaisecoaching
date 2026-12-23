import Link from "next/link";
import type { ReactNode } from "react";
import { isLive } from "@/content/site";

/** A visible gap in the draft. Renders nothing once the site is live. */
export function Draft({ children }: { children: ReactNode }) {
  if (isLive) return null;
  return (
    <span className="draft">
      <b>Draft</b> {children}
    </span>
  );
}

export function ApplyLink({ children = "Apply for coaching", href = "/apply", className = "" }: { children?: ReactNode; href?: string; className?: string }) {
  return (
    <Link href={href} className={`btn ${className}`}>
      {children}
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3" /></svg>
    </Link>
  );
}

/** The CBC letters from the logo. Colours come from CSS so it works on any ground. */
export function Letters({ className = "" }: { className?: string }) {
  return (
    <svg className={`letters ${className}`} viewBox="130 1046 1308 333" aria-hidden="true">
      <path className="l1" d="M162 1242l37 35 32 32 284 36 49-65-3-48-79-6-19 24-206-17-25-25-12-58 17-22 214 7 24 27 81 4-3-48-65-72H176l-46 60z" />
      <path className="l2" fillRule="evenodd" d="M926 1361l59-79 3-48-24-32 24-33 4-55-52-68H568l19 308 197 25zM913 1138l-1 10-14 18-115 5-126-6-2-45 128 4 116-3zm-18 108l13 16v10l-14 18-111 11-122-12-2-44 124 9z" />
      <path className="l3" d="M1004 1280l49 65 284-36 69-67 9-40-79 6-25 25-206 17-18-24 6-64 24-27 214-7 17 22 81-4 9-40-46-60h-312l-52 58-13 14z" />
    </svg>
  );
}
