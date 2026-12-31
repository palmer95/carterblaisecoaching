import Link from "next/link";
import { HeroStage } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { Included } from "@/components/included";
import { Faq, FinalCall, Footer, Offers, Portrait, ResultsWall } from "@/components/sections";
import { ApplyLink } from "@/components/ui";
import { WeekBuilder } from "@/components/week";
import { brand } from "@/content/site";
import { homeData, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/");

export default function Home() {
  return (
    <>
      <JsonLd data={homeData} />
      <section className="hero">
        <HeroStage />
        <div className="hero-copy">
          <h1>
            <span>Built for the stage.</span> <span>Coached for you.</span>
          </h1>
          <div className="hero-foot">
            <p>Coaching from competitive bodybuilder {brand.coach}, online or in person around Phoenix.</p>
            <div>
              <ApplyLink />
              <a className="quiet" href="#offers">See plans and prices</a>
            </div>
          </div>
        </div>
      </section>

      <Included />

      <section className="teal">
        <div className="wrap">
          <h2>See what your week could look like.</h2>
          <WeekBuilder />
        </div>
      </section>

      <section className="pink" id="results">
        <div className="wrap">
          <h2>This wall is waiting.</h2>
          <ResultsWall />
        </div>
      </section>

      <section className="white">
        <div className="wrap split">
          <Portrait />
          <div>
            <h2>Judged on the details. Coaches the details.</h2>
            <p className="lead">
              Carter Blaise competes in bodybuilding, where every skipped week shows under the lights. That is the eye he
              brings to your training, your food and your check-ins.
            </p>
            <Link className="text-link" href="/about">Meet Carter</Link>
          </div>
        </div>
      </section>

      <section className="blue" id="offers">
        <div className="wrap">
          <h2>Pick your plan.</h2>
          <Offers />
        </div>
      </section>

      <section className="night insta">
        <div className="wrap">
          <p className="lead">Training clips, posing and the days between shows.</p>
          <a href={brand.instagramUrl} className="handle">@<wbr />{brand.instagram}</a>
          <a className="quiet" href={brand.instagramUrl}>Follow on Instagram</a>
        </div>
      </section>

      <section className="white">
        <div className="wrap faq-wrap">
          <h2>Good questions.</h2>
          <Faq />
        </div>
      </section>

      <FinalCall />
      <Footer />
    </>
  );
}
