import type { Metadata } from "next";
import { FinalCall, Footer, ResultsWall } from "@/components/sections";

export const metadata: Metadata = { title: "Results", description: "Real clients, real timeframes, shown with permission." };

export default function Results() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Real people only.</h1>
          <p className="lead">Same light, same pose, honest dates. That is the rule for every photo on this page.</p>
        </div>
      </section>
      <section className="teal"><div className="wrap"><ResultsWall /></div></section>
      <FinalCall />
      <Footer />
    </>
  );
}
