# Compass Events

Website for Compass Events, an event management and production company concept for Sri Lanka, by Compass Digital.

Live: https://compass-events-three.vercel.app

Astro 6 and TypeScript. Every page is static, with small vanilla scripts and no UI framework. Design rules are in [DESIGN.md](DESIGN.md).

## Run it

Needs Node 22.12 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run preview  # serves dist/
npm run check    # types
npm run lint
npm test         # enquiry rules
```

## Pages

| Path | Contents |
|---|---|
| `/` | Hero, formats, services, work, production, process, principles, show day, audiences, FAQ |
| `/services`, `/experiences` | Every service and event format in detail |
| `/work`, `/work/[slug]` | Portfolio with filter, and project pages with running order, production notes and gallery |
| `/plan` | Enquiry form. `?type=weddings` and `?service=production` fill in the first answers |
| `/about`, `/contact`, `/privacy`, `/terms`, `/credits` | Supporting pages |

## Replace the placeholders

| What | Where |
|---|---|
| Email, phone, WhatsApp, address, hours, social links | `src/config/site.ts` (change `null` to the real value) |
| Event formats and services | `src/data/formats.ts`, `src/data/services.ts` (`status`, or `show: false` to remove one) |
| Portfolio | `src/data/projects.ts` (set `demo: false` for real work) |
| Principles, production, FAQ, audiences | `src/data/content.ts` |
| Testimonials | `testimonials` in `src/data/content.ts`. The section stays hidden while the list is empty |
| Photographs | `src/assets/img`, alt text in `src/data/photos.ts`, credits in `src/data/credits.json` |
| Budget and guest ranges, conditional questions | `src/lib/enquiry.ts` |

A WhatsApp number turns on the WhatsApp buttons. An email address turns on "Open in Email".

## Connect the enquiry form

With no endpoint, the form validates the answers, says clearly that nothing was sent, and offers a copy of the enquiry.

To deliver enquiries, set `PUBLIC_ENQUIRY_ENDPOINT` (see `.env.example`) to a URL that accepts a JSON `POST`, then rebuild. The value is public, so never put a secret in it. The page reports success only after a 2xx answer. Add validation and spam protection on the server.

## Deploy

Vercel project `compass-events` builds from `main`. `vercel.json` sets clean URLs, caching and security headers. If the domain changes, update `site` in `astro.config.mjs`, `url` in `src/config/site.ts` and `public/robots.txt`.

## Content status

The repository had no business information when the site was built. Services and formats are proposals, all six projects are invented demonstrations, and the photographs come from Wikimedia Commons. See the page at `/credits` for licences.

`@emnapi/*` is pinned under `overrides` in `package.json` because npm otherwise installs two versions and `astro check` fails.
