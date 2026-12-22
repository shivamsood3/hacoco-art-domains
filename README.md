# Hacoco Multi Domain Landing Pages

Single Next.js codebase that renders three distinct landing pages by hostname.

- `hacococapital.com`: private real estate capital access
- `investwithhacoco.com`: South Delhi real estate buyer conversion and SEO blog
- `hacocoadvisory.com`: hotel acquisitions and M&A, valuations, leasing, sales, and brand or management partners

## File Structure

- `src/app/(sites)`: pages for `hacococapital.com` and `investwithhacoco.com`, sharing one root layout.
- `src/app/(advisory)`: pages for `hacocoadvisory.com`, with their own root layout, fonts and `advisory.css`.
- `src/app/*`: handlers shared by every domain (lead API, sitemap, robots, manifest, icons).
- `src/components/advisory`: header, footer, sections and brief form for Hacoco Advisory.
- `src/lib/advisory-content.ts`, `advisory-facts.ts`, `advisory-mandates.ts`: Hacoco Advisory copy, contact details and the mandates list.
- `src/lib/site-config.ts`: per-domain config for the other sites, plus lead, sitemap and structured data settings for all.

## Domain Mapping

- `hacococapital.com` uses the Hacoco Capital real estate capital config.
- `investwithhacoco.com` uses the South Delhi real estate conversion config.
- `hacocoadvisory.com` uses the Hacoco Advisory hotel advisory config.

All three domains should point to the same deployment. For Capital and Invest, the app reads the hostname at runtime and renders the matching config from `src/lib/site-config.ts`. For Advisory, host rules in `next.config.ts` send page requests to the static pages in `src/app/(advisory)/advisory-site`; public URLs do not change. Preview deployments of branches named `advisory-*` show the Advisory site.

## Routes

- `/` renders the correct landing page for the current hostname.
- `/terms` renders domain aware Terms of Use.
- `/privacy` renders domain aware Privacy Policy.
- `/blog` renders only on `investwithhacoco.com`.
- `/blog/[slug]` renders South Delhi real estate articles only on `investwithhacoco.com`.
- `/hotel-advisory` and `/hotel-advisory/[slug]` render the Hacoco Advisory services index and service pages. `/team` redirects to `/about` on this domain.
- `/archive/commodities` preserves the previous commodity desk content as a no-index archive.

## Environment Variables

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `RESEND_CAPITAL_TO=advisory@hacococapital.com`
- `RESEND_INVESTOR_TO=shiv@hacococapital.com`
- `RESEND_ADVISORY_TO=shiv@hacocoadvisory.com`
- `GOOGLE_SHEETS_WEBHOOK_URL`
- `NEXT_PUBLIC_GA4_ID`
- `NEXT_PUBLIC_GOOGLE_ADS_ID`
- `NEXT_PUBLIC_META_PIXEL_ID`
- `GOOGLE_SITE_VERIFICATION_CAPITAL`, `GOOGLE_SITE_VERIFICATION_INVESTOR`, and `GOOGLE_SITE_VERIFICATION_ADVISORY` when Search Console provides HTML-tag tokens
- `BING_SITE_VERIFICATION_CAPITAL`, `BING_SITE_VERIFICATION_INVESTOR`, and `BING_SITE_VERIFICATION_ADVISORY` when Bing Webmaster Tools provides meta-tag tokens

## Local Setup

1. `cd /Users/shivamsood/hacoco-art-domains`
2. `npm install`
3. `cp .env.example .env.local`
4. Fill in the environment variables.
5. `npm run dev`

## Local Hostname Routing Test

Add these entries to `/etc/hosts`:

```text
127.0.0.1 hacococapital.local
127.0.0.1 investwithhacoco.local
127.0.0.1 hacocoadvisory.local
```

Then open:

- `http://hacococapital.local:3000`
- `http://investwithhacoco.local:3000`
- `http://investwithhacoco.local:3000/blog`
- `http://hacocoadvisory.local:3000`

## Lead Handling

Form submissions go to `src/app/api/leads/route.ts`.

The API route:

1. Validates the payload.
2. Includes `domain` and `leadTag`.
3. Sends an email through Resend.
4. Logs the same lead to a Google Sheets webhook when configured.
5. Ignores honeypot submissions before sending email or webhook requests.

Email routing:

- `CAP-LEAD` goes to `advisory@hacococapital.com`
- `INV-LEAD` goes to `shiv@hacococapital.com`
- `ADV-LEAD` goes to `shiv@hacocoadvisory.com`

## Vercel Deployment

1. Push this project to GitHub.
2. Import the repo into one Vercel project.
3. Add all environment variables in the Vercel project settings.
4. Add all production domains to that same project.
5. Update DNS for each domain to the Vercel target shown in the dashboard.

Because pages are chosen by hostname, one deployment serves all three websites.

## Cost Controls

- No middleware or proxy layer is used for hostname routing.
- The only internal API call is `/api/leads`, and it runs only after a form submit.
- Analytics scripts load only when their public environment variables are configured.
- Duplicate form submits are guarded on the client.
- Bot honeypot submissions return success without sending email or webhook requests.

## Notes

- The page system is config driven.
- Two sites now focus on real estate.
- The public Hacoco Advisory site focuses on hotel advisory; the former commodity desk is preserved as an archive route.
- No fake testimonials are included.
- Commodity imagery uses static, curated references rather than scraping.
