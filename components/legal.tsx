import type { ReactNode } from "react";
import { legal } from "@/content/site";
import { Footer } from "./sections";
import { Draft } from "./ui";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <section className="page-head"><div className="wrap"><h1>{title}</h1></div></section>
      <section className="white">
        <div className="wrap">
          <div className="prose">
            {legal.reviewedOn ? <p>Last updated {legal.reviewedOn}</p> : <Draft>A starting outline. A lawyer needs to review it before launch</Draft>}
            {children}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
