import type { Metadata } from "next";
import { Barbell } from "@/components/barbell";
import { Faq, FinalCall, Footer, Offers } from "@/components/sections";

export const metadata: Metadata = { title: "Coaching", description: "1:1 Coaching and Contest Prep with Carter Blaise. See what is included and apply." };

export default function Coaching() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>One coach. One plan. Yours.</h1>
          <p className="lead">Pick the one that sounds like you. If you are not sure, apply anyway and Carter will help you choose.</p>
        </div>
      </section>
      <section className="blue"><div className="wrap"><h2>Two ways in.</h2><Offers /></div></section>
      <section className="night"><div className="wrap"><h2>Every step adds a plate.</h2><Barbell /></div></section>
      <section className="white"><div className="wrap faq-wrap"><h2>Good questions.</h2><Faq /></div></section>
      <FinalCall />
      <Footer />
    </>
  );
}
