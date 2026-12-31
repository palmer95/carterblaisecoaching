import type { Metadata } from "next";
import { about, brand, offers } from "../content/site.ts";

/**
 * Every public page and what search engines and link previews see for it.
 * A new page goes here first: its metadata and the sitemap both read this list,
 * and a test fails if a page is missing.
 */
type Page = { title: string; description: string; unlisted?: true };
export const pages = {
  "/": {
    title: `${brand.name} | Online coaching and Phoenix training`,
    description: "1:1 training and nutrition coaching from competitive bodybuilder Carter Blaise. Online, or in person around Phoenix, Arizona.",
  },
  "/coaching": {
    title: "Coaching Packages and Prices",
    description: "Coaching, workout programs, meal plans, in-person training around Phoenix and 1:1 video consultations with Carter Blaise. See what is included and the prices.",
  },
  "/results": {
    title: "Client Results",
    description: "Client results from Carter Blaise Coaching go up only with permission, in the same light and pose, with honest dates.",
  },
  "/about": {
    title: "About Carter Blaise",
    description: "Meet Carter Blaise, a competitive bodybuilder and online coach who brings a judge's eye for detail to your training.",
  },
  "/apply": {
    title: "Apply for Coaching",
    description: "Apply for coaching, a plan or a training session with Carter Blaise. Seven quick steps, with no payment and no commitment.",
  },
  "/privacy": {
    title: "Privacy",
    description: "What Carter Blaise Coaching collects when you apply, why we collect it, and how to ask us to delete it.",
  },
  "/terms": {
    title: "Terms",
    description: "The terms for using this website and applying for online coaching with Carter Blaise Coaching.",
  },
  "/refunds": {
    title: "Refunds",
    description: "How refunds and cancelling work at Carter Blaise Coaching.",
  },
  // The Instagram bio page. It repeats the home page, so it stays out of search and the sitemap.
  "/links": {
    title: "Links",
    description: "Apply for coaching, see how it works, and find Carter Blaise on Instagram.",
    unlisted: true,
  },
} satisfies Record<string, Page>;
export type Path = keyof typeof pages;

/** The page's one true address. The domain is set once, as brand.url in content/site.ts. */
export const canonical = (path: Path) => brand.url + path;
export const listed = (Object.keys(pages) as Path[]).filter((p) => !("unlisted" in pages[p]));

export function pageMeta(path: Path): Metadata {
  const page: Page = pages[path];
  const title = path === "/" ? page.title : `${page.title} | ${brand.name}`;
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: canonical(path) },
    openGraph: {
      type: "website", siteName: brand.name, locale: "en_US", url: canonical(path), title, description: page.description,
      images: [{ url: "/brand/share.png", width: 1200, height: 630, alt: brand.name }],
    },
    // Left out otherwise, so the draft-wide "keep out of search" setting still applies.
    ...(page.unlisted && { robots: { index: false, follow: false } }),
  };
}

const business = `${brand.url}/#business`;
const coach = `${brand.url}/about#carter`;
const person = {
  "@type": "Person", "@id": coach, name: brand.coach, url: canonical("/about"),
  jobTitle: "Online coach", sameAs: [brand.instagramUrl],
};

/**
 * Structured data. Only what the pages already say: no results, ratings or credentials
 * until Carter confirms them.
 */
export const homeData = [
  { "@type": "WebSite", "@id": `${brand.url}/#website`, name: brand.name, url: canonical("/"), publisher: { "@id": business } },
  {
    "@type": "Organization", "@id": business, name: brand.name, url: canonical("/"),
    logo: `${brand.url}/apple-icon.png`, sameAs: [brand.instagramUrl], founder: person,
    ...(brand.email && { email: brand.email }),
  },
];
const serviceType = {
  "all-in": "Online fitness and nutrition coaching", workout: "Workout programming",
  meal: "Meal planning", session: "In-person personal training",
  consult: "Online fitness consultation",
};
export const coachingData = offers.map((o) => ({
  "@type": "Service", "@id": `${canonical("/coaching")}#${o.id}`, name: o.name, description: o.pitch,
  serviceType: serviceType[o.id], url: `${canonical("/coaching")}#${o.id}`,
  ...(o.id === "session" && { areaServed: { "@type": "City", name: "Phoenix, Arizona" } }),
  provider: { "@type": "Organization", "@id": business, name: brand.name, url: canonical("/") },
  offers: o.prices.map((p) => ({ "@type": "Offer", price: p.usd, priceCurrency: "USD", description: `${p.label} ${p.term}` })),
}));
export const aboutData = [
  {
    "@type": "ProfilePage", url: canonical("/about"),
    mainEntity: { ...person, ...(about.portrait && { image: brand.url + about.portrait }) },
  },
];
