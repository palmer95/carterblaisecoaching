import { JsonLd } from "@/components/json-ld";
import { FinalCall, Footer, Portrait } from "@/components/sections";
import { Draft } from "@/components/ui";
import { about, brand } from "@/content/site";
import { aboutData, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/about");

export default function About() {
  return (
    <>
      <JsonLd data={aboutData} />
      <section className="page-head">
        <div className="wrap">
          <h1>Carter Blaise</h1>
          <p className="lead">Competitive bodybuilder. Online coach. Maybe your coach.</p>
        </div>
      </section>
      <section className="white">
        <div className="wrap split">
          <Portrait />
          <div className="prose">
            <h2>The story</h2>
            {about.story ? about.story.map((p) => <p key={p}>{p}</p>) : (
              <>
                <p>
                  Bodybuilding is a strange sport. You train for months, walk out under the lights, turn around, and let
                  a row of judges study your back. There is nowhere to hide a skipped week.
                </p>
                <p>Carter Blaise competes in it, and he coaches with that same eye for detail.</p>
                <Draft>Carter&apos;s own story goes here</Draft>
              </>
            )}
            <h2>On stage</h2>
            {about.shows.length ? (
              <ul>{about.shows.map((s) => <li key={`${s.year}${s.show}`}>{s.year}: {s.show}, {s.division}, {s.placing}</li>)}</ul>
            ) : <Draft>Shows, divisions and placings to come from Carter</Draft>}
            {about.certifications === null ? <Draft>Certifications, if he has any</Draft> : about.certifications.length > 0 && (
              <><h2>Certifications</h2><ul>{about.certifications.map((c) => <li key={c}>{c}</li>)}</ul></>
            )}
            <p><a className="text-link" href={brand.instagramUrl}>Follow along at @{brand.instagram}</a></p>
          </div>
        </div>
      </section>
      <FinalCall />
      <Footer />
    </>
  );
}
