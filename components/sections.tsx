import Link from "next/link";
import { about, brand, faq, isLive, offers, results, typicalResult } from "@/content/site";
import { ApplyLink, Draft, Letters } from "./ui";

export function Offers() {
  return (
    <div className="offers">
      {offers.map((o) => (
        <article key={o.id} id={o.id} className={`offer ${o.id}`}>
          <div className="offer-top">
            <h3>{o.name}</h3>
            <p className="pitch">{o.pitch}</p>
            <div className="prices">
              {o.prices.map((p, i) => (
                <p key={p.label}>{i > 0 && <span>or </span>}<b>{p.label}</b> <span>{p.term}</span></p>
              ))}
            </div>
          </div>
          <ul>{o.includes.map((x) => <li key={x}>{x}</li>)}</ul>
          {o.note && <p className="note">{o.note}</p>}
          <ApplyLink href={`/apply?offer=${o.id}`}>{o.button}</ApplyLink>
        </article>
      ))}
    </div>
  );
}

export function ResultsWall() {
  if (results.length === 0 || !typicalResult)
    return (
      <div className="wall">
        <div className="frames" aria-hidden="true">
          <div><span>You</span></div>
          <div><span>could be</span></div>
          <div><span>up here</span></div>
        </div>
        <div className="wall-copy">
          <p className="lead">
            No stock photos. No borrowed transformations. Everyone who goes up here will be a real client, shown with
            their permission and an honest timeframe.
          </p>
          <ApplyLink>Be one of the first</ApplyLink>
          <Draft>Waiting for client photos, quotes and signed releases</Draft>
        </div>
      </div>
    );
  return (
    <>
      <div className="cases">
        {results.map((r) => (
          <article key={r.name}>
            <div className="pair">
              <figure><img src={r.before} alt={`${r.name} at the start`} loading="lazy" /><figcaption>Start</figcaption></figure>
              <figure><img src={r.after} alt={`${r.name} after ${r.timeframe}`} loading="lazy" /><figcaption>{r.timeframe}</figcaption></figure>
            </div>
            <h3>{r.name}</h3>
            <p>{r.start}</p>
            <p>{r.change}</p>
            <blockquote>{r.quote}</blockquote>
          </article>
        ))}
      </div>
      <p className="typical">What to expect: {typicalResult}</p>
    </>
  );
}

export function Portrait() {
  return about.portrait ? (
    <img className="portrait" src={about.portrait} alt={brand.coach} loading="lazy" />
  ) : (
    <div className="portrait empty">
      <img src="/brand/figure.svg" alt="Illustration of Carter from behind in a double-bicep pose" width={1400} height={994} loading="lazy" />
      {!isLive && <Draft>Carter&apos;s portrait goes here</Draft>}
    </div>
  );
}

export function Faq() {
  return (
    <div className="faq">
      {faq.filter((f) => f.a || !isLive).map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          {f.a ? <p>{f.a}</p> : <p><Draft>Carter to answer</Draft></p>}
        </details>
      ))}
    </div>
  );
}

export function FinalCall() {
  return (
    <section className="final">
      <div className="wrap">
        <h2>Your first rep is the form.</h2>
        <p className="lead">Seven quick steps. No payment and no commitment.</p>
        <ApplyLink className="dark" />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <Letters />
        <div className="foot-row">
          <p>
            {brand.name}
            <br />
            <a href={brand.instagramUrl}>@{brand.instagram}</a>
            {brand.email && <><br /><a href={`mailto:${brand.email}`}>{brand.email}</a></>}
          </p>
          <nav aria-label="Footer">
            <Link href="/coaching">Coaching</Link>
            <Link href="/results">Results</Link>
            <Link href="/about">About</Link>
            <Link href="/apply">Apply</Link>
          </nav>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/refunds">Refunds</Link>
          </nav>
        </div>
        <p className="fine">
          Coaching is not medical advice. Talk to your doctor before you change how you train or eat. Site by Palmer
          Technologies.
        </p>
      </div>
    </footer>
  );
}
