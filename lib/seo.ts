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
    title: `${brand.name} | 1:1 online coaching`,
    description: "1:1 training and nutrition coaching from competitive bodybuilder Carter Blaise. Built for the stage. Coached for you.",
  },
  "/coaching": {
    title: "1:1 Coaching and Contest Prep",
    description: "Two ways to train with Carter Blaise: 1:1 online coaching to build muscle or get lean, and contest prep for the stage.",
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
    description: "Apply for 1:1 coaching or contest prep with Carter Blaise. Seven quick steps, with no payment and no commitment.",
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
 * Structured data. Only what the pages already say: no prices, results, ratings or
 * credentials until Carter confirms them.
 */
export const homeData = [
  { "@type": "WebSite", "@id": `${brand.url}/#website`, name: brand.name, url: canonical("/"), publisher: { "@id": business } },
  {
    "@type": "Organization", "@id": business, name: brand.name, url: canonical("/"),
    logo: `${brand.url}/apple-icon.png`, sameAs: [brand.instagramUrl], founder: person,
    ...(brand.email && { email: brand.email }),
  },
];
export const coachingData = offers.map((o) => ({
  "@type": "Service", "@id": `${canonical("/coaching")}#${o.id}`, name: o.name, description: o.pitch,
  serviceType: o.id === "prep" ? "Bodybuilding contest prep coaching" : "Online fitness coaching",
  url: canonical("/coaching"),
  provider: { "@type": "Organization", "@id": business, name: brand.name, url: canonical("/") },
}));
export const aboutData = [
  {
    "@type": "ProfilePage", url: canonical("/about"),
    mainEntity: { ...person, ...(about.portrait && { image: brand.url + about.portrait }) },
  },
];
