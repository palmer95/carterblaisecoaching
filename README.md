# Carter Blaise coaching site

Coaching website for Carter Blaise, a competitive bodybuilder and online coach. Built by Palmer Technologies LLC.

| | |
| --- | --- |
| Brand | Carter Blaise Coaching (CBC) |
| Planned domain | carterblaisecoaching.com (Carter owns it, not connected yet) |
| Instagram | [@carterblaiselifts](https://www.instagram.com/carterblaiselifts), about 1,500 followers |

**Status (24 December 2026): full draft, in Miami Vice,** at https://carter-blaise-site.vercel.app and hidden from search. Pushing to `main` updates it. Gaps that only Carter can fill show a dashed "Draft" note.

## Run it

```sh
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run todo` | Lists everything still needed from Carter |
| `npm run check` | Types, tests and production build |
| `npm run seo -- <address>` | Checks what search engines see on a running site, without JavaScript |

## Change it

- **Words, prices, FAQ, results:** `content/site.ts`. Leave unknowns as `null`.
- **Logo:** the figure is `public/brand/figure.svg`. The CBC letters are `Letters` in `components/ui.tsx`. Icons are in `app/`. The site uses the second logo, redrawn on 22 December (`assets/brand-v2`).
- **New page:** add it to `lib/seo.ts`. That sets its title, description, address, link preview and sitemap entry. Structured data for services goes there too.
- **Colours:** top of `app/globals.css`.

## Go live

1. Finish `npm run todo`. The build refuses to go live while anything is open.
2. Create a Resend account, verify the domain, and set the three email values in `.env.example`.
3. Set `NEXT_PUBLIC_SITE_LIVE=true`. This hides draft notes and lets Google in.
4. Connect the domain in Vercel. Make `carterblaisecoaching.com` the main one and have `www` redirect to it. If the domain ever changes, edit `url` in `content/site.ts`.
5. Run `npm run seo -- https://carterblaisecoaching.com`. Then add the site to Google Search Console and submit `/sitemap.xml`.
6. Add rate limiting for the application form at the host. It has a bot trap but no rate limit yet.

Stripe is not connected. Carter sends payment links by hand until Phase 4.

## Docs

| Doc | What it covers |
| --- | --- |
| [ROADMAP.md](ROADMAP.md) | The phased build plan. Start here. |
| [docs/01-reference-teardown.md](docs/01-reference-teardown.md) | What thebrazilianviking.com does, and where we beat it |
| [docs/02-positioning.md](docs/02-positioning.md) | Audience, message, offers, proof |
| [docs/03-sitemap-and-features.md](docs/03-sitemap-and-features.md) | Pages, home page order, application and checkout, Instagram, results |
| [docs/04-design-direction.md](docs/04-design-direction.md) | Look, type, colour, motion, photography |
| [docs/05-stack.md](docs/05-stack.md) | Technology, running costs, compliance |
| [docs/06-questions-for-carter.md](docs/06-questions-for-carter.md) | What we need from Carter, ready to send |
| [logo/](logo/) | First CBC logo and earlier rounds |
| [assets/](assets/) | Logos, icons and photos, ready for the site build |
# carterblaisecoaching
