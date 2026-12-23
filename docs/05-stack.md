# Stack

Chosen to match what Palmer Technologies already uses, and to keep running costs low.

## Recommendation

| Part | Choice | Why |
| --- | --- | --- |
| Site | Next.js 16, React, TypeScript | Same as the Palmer Technologies site. Pages arrive ready-made, so they load fast and share well |
| Styling | Plain CSS in one file | The design is mostly custom shapes, so Tailwind added little |
| Animation | CSS and small scripts, no library | Keeps phones fast |
| Hosting | Vercel | Preview link for every change |
| Payments | Stripe Checkout, Billing and customer portal | Cards, renewals and cancellations handled for us |
| Applications | Supabase database | Private storage for applications |
| Email | Resend | Alerts to Carter and replies to applicants |
| Content | Typed files in the project | Simple at launch. Add an editing tool in Phase 6 if Carter updates often |
| Analytics | Plausible, or Vercel Analytics | Light, and avoids advertising cookies |
| Coaching delivery | An existing platform | See below |

### Why not the Vite setup used for Y2K GLO?

That setup shows the same preview for every shared link. This site lives on Instagram shares, so each page needs its own preview and a fast first load.

### Why not Squarespace, Framer or similar?

They would be quicker to put up. We would give up the custom hero, the tailored application flow and some speed. If Carter wants something live next week, a one-page version in one of these is a fair stopgap.

## Coaching platform

If Carter already uses one, keep it. If not, compare **Trainerize**, **Everfit** and **TrueCoach** with free trials.

Published comparisons put entry plans at roughly $20 to $55 a month, rising with client numbers. Those sources disagree with one another and many are written by the vendors, so check each pricing page before choosing.

Decide on: price at 10 and 50 clients, workout videos, check-in photos, messages, nutrition tools, and whether Stripe payments taken on our site can sit alongside it.

## Running costs to expect

| Item | Cost |
| --- | --- |
| Stripe card fee (US) | 2.9% + 30¢ per payment |
| Stripe Billing | 0.7% of recurring payments |
| Domain, hosting, database, email | Confirm current plans in Phase 0 |
| Coaching platform | See above |

Example: on a $199 monthly payment, Stripe takes about $7.46 and Carter receives about $191.54.

Carter should own the domain, Stripe, Instagram and coaching platform accounts. We are invited as collaborators.

## Quality targets

- Main content visible within 2.5 seconds on a mid-range phone
- Lighthouse 90 or higher on mobile for performance, accessibility and search
- Readable contrast, keyboard access and labels on every form field
- Works in Safari, Chrome and Instagram's in-app browser

## Privacy and compliance

This is a planning checklist, not legal advice. A lawyer should review the final terms.

- **Subscriptions:** show the price, renewal and cancellation terms before payment, get clear consent, and make cancelling easy. The FTC's 2024 "click to cancel" rule was struck down in July 2025 and a new rule is being considered, but existing federal law (ROSCA) and state renewal laws still apply.
- **Testimonials:** state generally expected results wherever a standout result is shown.
- **Applicant data:** collect little, restrict access, and delete unsuccessful applications after a set period.
- **Health answers:** collect only from paying clients, preferably inside the coaching platform.
- **Client photos:** signed release for each person.
- **Age:** 18 and over.
- **Spam protection:** hidden field and rate limits on the form.

## Sources, checked 21 December 2026

- [Stripe Billing pricing](https://stripe.com/billing/pricing)
- [Meta: Basic Display API shutdown](https://developers.facebook.com/blog/post/2024/09/04/update-on-instagram-basic-display-api)
- [FTC endorsement guidance](https://www.ftc.gov/news-events/topics/truth-advertising/advertisement-endorsements)
- [Jones Day on the click-to-cancel rule, May 2026](https://www.jonesday.com/en/insights/2026/05/ftc-revives-clicktocancel-rule-new-risks-for-subscription-businesses)
- [G2: Trainerize, Everfit and TrueCoach compared](https://www.g2.com/compare/abc-trainerize-vs-everfit-vs-truecoach)

These were read through search summaries, so open the originals before relying on a figure or a legal point.
