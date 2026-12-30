import { Barbell } from "@/components/barbell";
import { JsonLd } from "@/components/json-ld";
import { Faq, FinalCall, Footer, Offers } from "@/components/sections";
import { coachingData, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/coaching");

export default function Coaching() {
  return (
    <>
      <JsonLd data={coachingData} />
      <section className="page-head">
        <div className="wrap">
          <h1>One coach. One plan. Yours.</h1>
          <p className="lead">Pick the one that sounds like you. If you are not sure, apply anyway and Carter will help you choose.</p>
        </div>
      </section>
      <section className="blue"><div className="wrap"><h2>Packages and prices.</h2><Offers /></div></section>
      <section className="night"><div className="wrap"><h2>Every step adds a plate.</h2><p className="lead">How All-Inclusive works, from your first message to your weekly check-in.</p><Barbell /></div></section>
      <section className="white"><div className="wrap faq-wrap"><h2>Good questions.</h2><Faq /></div></section>
      <FinalCall />
      <Footer />
    </>
  );
}
