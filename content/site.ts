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
  id: "all-in" | "workout" | "meal" | "session" | "consult";
  name: string;
  pitch: string;
  /** Every way to pay. The first one is the headline price. */
  prices: { usd: number; label: string; term: string }[];
  includes: string[];
  /** Limits the buyer should know before they apply. */
  note?: string;
  button: string;
};

/** Packages and prices from Carter, 29 December 2026 (consultation added 30 December). The first one is featured. */
export const offers: Offer[] = [
  {
    id: "all-in",
    name: "All-Inclusive",
    pitch: "Food, training and Carter in your corner every day.",
    prices: [
      { usd: 600, label: "$600", term: "for 3 months" },
      { usd: 300, label: "$300", term: "for month 1, then $175 a month" },
    ],
    includes: [
      "Custom meal plan",
      "Custom workout plan",
      "Weekly check-ins, with adjustments when you need them",
      "Weekly form review of the workout videos you send",
      "Daily access to Carter by text or call",
      "Bloodwork interpretation and assistance",
      "Cooking and meal prep help, including macro-friendly treats",
      "1 free in-person training session if you are local in Arizona",
    ],
    note: "Natural or enhanced, no judgment. Your doctor handles the medical side, and Carter builds your training and food around it.",
    button: "Apply for All-Inclusive",
  },
  {
    id: "workout",
    name: "Workout Program Only",
    pitch: "A full program for bodybuilding, body recomposition, strength or your sport.",
    prices: [{ usd: 150, label: "$150", term: "one-time payment" }],
    includes: ["A full 4 to 6 month workout program", "Form review and correction on the videos you send"],
    note: "Includes 3 months of assistance.",
    button: "Get a program",
  },
  {
    id: "meal",
    name: "Meal Plan Only",
    pitch: "Food picked for your needs and your taste.",
    prices: [{ usd: 99, label: "$99", term: "one-time payment" }],
    includes: ["Specific foods chosen for you", "Macros worked out"],
    note: "Does not include ongoing coaching, or changes later as your bodyweight shifts. All-Inclusive covers those.",
    button: "Get a meal plan",
  },
  {
    id: "session",
    name: "In-Person Training Session",
    pitch: "Train with Carter at the gym of your choice, around Phoenix.",
    prices: [{ usd: 75, label: "$75", term: "for up to 90 minutes" }],
    includes: [
      "Within 25 minutes of Phoenix",
      "Optional photos and videos of your session, shot on a Sony 4K mirrorless camera",
      "Your photos and videos sent within 24 hours, yours to keep",
    ],
    note: "Farther out, you cover Carter's travel. At gyms other than EōS, Absolute Recomp and Crunch Fitness, you also cover his entry fee if there is one.",
    button: "Request a session",
  },
  {
    id: "consult",
    name: "1:1 Consultation",
    pitch: "Bring any health and fitness questions. Get answers from Carter, face to face.",
    prices: [{ usd: 50, label: "$50", term: "for 30 minutes" }],
    includes: ["A private video call on Google Meet", "Just you and Carter", "Any questions about health and fitness"],
    button: "Request a consultation",
  },
];

/**
 * Photos of meals Carter really eats, never stock. Put the files in public/meals.
 * The first one shows large. Up to three are shown.
 */
export const meals: { src: string; alt: string }[] = [];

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
    a: "No. Programs cover bodybuilding, body recomposition, strength and sport-specific training, so you never have to step on a stage.",
  },
  {
    q: "Why do I have to apply?",
    a: "Because coaching only works if it is a good match. Your answers show Carter where you are and whether he is the right coach for you. Applying costs nothing.",
  },
  {
    q: "What happens after I apply?",
    a: "Carter reads it himself and replies. If it is a fit, you get a link to pay and a start date. You pay nothing before that.",
  },
  {
    q: "Will my plan change as I do?",
    a: "On All-Inclusive, yes. Carter checks in every week and adjusts when you need it. Meal Plan Only is a one-time plan with no later changes. Workout Program Only comes with 3 months of assistance.",
  },
  {
    q: "Where are the in-person sessions?",
    a: "At the gym of your choice within 25 minutes of Phoenix, Arizona. Carter can travel farther if you cover the trip.",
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
  [about.story === null, "Carter's story"],
  [about.shows.length === 0, "Competition record"],
  [about.certifications === null, "Certifications (use an empty list if none)"],
  [meals.length === 0, "Photos of meals Carter actually eats"],
  [about.portrait === null, "Portrait photo with usage rights"],
  [results.length > 0 && typicalResult === null, "Typical client result, to show beside case studies"],
  ...faq.map((f): [boolean, string] => [f.a === null, `FAQ answer: ${f.q}`]),
  [legal.businessName === null, "Legal business name"],
  [legal.refundPolicy === null, "Refund and cancellation policy"],
  [legal.reviewedOn === null, "Legal review of privacy, terms and refunds"],
];
export const missing = list.filter(([open]) => open).map(([, label]) => label);

export const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";
