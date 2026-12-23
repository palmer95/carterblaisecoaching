/**
 * Everything Carter can change lives in this file.
 *
 * `null` (or an empty list) means "we do not know yet". The site shows a small
 * "Draft" note in its place, and `npm run todo` lists what is left. Never fill
 * a gap with a guess: ask Carter.
 */

export const brand = {
  name: "Carter Blaise Coaching",
  short: "CBC",
  coach: "Carter Blaise",
  url: "https://carterblaisecoaching.com",
  instagram: "carterblaiselifts",
  instagramUrl: "https://www.instagram.com/carterblaiselifts",
  email: null as string | null,
};

export type Offer = {
  id: "coaching" | "prep";
  name: string;
  pitch: string;
  /** For example "$200 a month". */
  price: string | null;
  commitment: string | null;
  includes: string[];
};

export const offers: Offer[] = [
  {
    id: "coaching",
    name: "1:1 Coaching",
    pitch: "For lifters who train hard and want it to show.",
    price: null,
    commitment: null,
    includes: [
      "Training written for you",
      "Nutrition targets that fit your life",
      "A weekly check-in",
      "Direct messages with Carter",
    ],
  },
  {
    id: "prep",
    name: "Contest Prep",
    pitch: "For anyone with a show date, or the nerve to pick one.",
    price: null,
    commitment: null,
    includes: [
      "Everything in 1:1 Coaching",
      "A timeline from today to show day",
      "Posing review",
      "Peak week and show-day support",
    ],
  },
];

/** Has Carter confirmed what each offer includes? */
export const offersConfirmed = false;

export const about = {
  /** Written by Carter, or written with Carter. One string per paragraph. */
  story: null as string[] | null,
  shows: [] as { year: number; show: string; division: string; placing: string }[],
  certifications: null as string[] | null,
  /** Path under /public, once we hold the rights. */
  portrait: null as string | null,
};

export type Result = {
  name: string;
  timeframe: string;
  start: string;
  change: string;
  quote: string;
  before: string;
  after: string;
  /** Date of the signed release. Required. */
  releaseSigned: string;
};
export const results: Result[] = [];
/** What a typical client can expect. Required before any result is shown. */
export const typicalResult = null as string | null;

export const faq: { q: string; a: string | null }[] = [
  {
    q: "Do I have to compete?",
    a: "No. Contest Prep is for the stage. 1:1 Coaching is for getting bigger, leaner or stronger with no show date in sight.",
  },
  {
    q: "Why do I have to apply?",
    a: "Because 1:1 only works if it is a good match. Your answers show Carter where you are and whether he is the right coach for you. Applying costs nothing.",
  },
  {
    q: "What happens after I apply?",
    a: "Carter reads it himself and replies. If it is a fit, you get a link to pay and a start date. You pay nothing before that.",
  },
  { q: "How soon will I hear back?", a: null },
  { q: "Do I need a full gym?", a: null },
  { q: "Can I cancel?", a: null },
];

export const legal = {
  /** Set to a date once a lawyer has reviewed the pages. */
  reviewedOn: null as string | null,
  businessName: null as string | null,
  refundPolicy: null as string | null,
};

const list: [boolean, string][] = [
  [brand.email === null, "Contact email address"],
  ...offers.flatMap((o): [boolean, string][] => [
    [o.price === null, `${o.name}: price`],
    [o.commitment === null, `${o.name}: commitment and billing terms`],
  ]),
  [!offersConfirmed, "What each offer includes"],
  [about.story === null, "Carter's story"],
  [about.shows.length === 0, "Competition record"],
  [about.certifications === null, "Certifications (use an empty list if none)"],
  [about.portrait === null, "Portrait photo with usage rights"],
  [results.length > 0 && typicalResult === null, "Typical client result, to show beside case studies"],
  ...faq.map((f): [boolean, string] => [f.a === null, `FAQ answer: ${f.q}`]),
  [legal.businessName === null, "Legal business name"],
  [legal.refundPolicy === null, "Refund and cancellation policy"],
  [legal.reviewedOn === null, "Legal review of privacy, terms and refunds"],
];
export const missing = list.filter(([open]) => open).map(([, label]) => label);

export const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";
