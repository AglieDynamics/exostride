# ExoStride website

Marketing site for ExoStride (T-1000 Series, Exo-as-a-Service, Exo OS). Next.js 16 App Router, TypeScript, CSS Modules. The page is fully prerendered; the only server code is the contact form action.

## Run it

```bash
pnpm install
cp .env.example .env.local   # then fill in the two values, see below
pnpm dev                     # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `pnpm dev` | Dev server with hot reload |
| `pnpm build` | Production build (prerenders the page, sitemap, robots, icons) |
| `pnpm start` | Serve the production build |
| `pnpm lint` | ESLint (Next core-web-vitals + TypeScript rules) |

## Contact form

The form posts to a Server Action (`src/lib/contact/actions.ts`) that validates with zod and sends the request through [Resend](https://resend.com). Partnership requests go to `partners@exostride.tech`; demo and reservation requests go to `sales@exostride.tech`. The visitor's address is set as `Reply-To`.

| Variable | Value |
| --- | --- |
| `RESEND_API_KEY` | Resend API key with sending access |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend, e.g. `ExoStride Website <website@exostride.tech>` |

Without these, the form shows "We couldn't send your request just now…" with the email address to write to, and the server logs which variables are missing. A hidden honeypot field filters basic bots; there is no rate limiting yet.

## Where things live

```
src/
  app/            layout (fonts, metadata), page, sitemap.ts, robots.ts, icons, OG image
  components/     one component + CSS Module per page section
  content/        shared copy and data: site links, FAQ, T-1000 specs
  lib/contact/    form schema, server action, Resend mailer
  hooks/          scroll position and reduced-motion hooks
  assets/images/  photos served through next/image (AVIF/WebP, responsive sizes)
public/
  assets/         the two PDFs (URLs kept from the original site)
  media/          hero video and poster
```

Design tokens (colours, fonts, spacing) are CSS variables at the top of `src/app/globals.css`. Light sections use the `.surface-light` class, which swaps the eyebrow and lead colours.

## Deploy

Any Node host works. The repo is linked to the Vercel project `exostride`: every push to `main` deploys to production and other branches get preview URLs. Add the two environment variables in the Vercel project settings. `metadataBase`, the sitemap and robots use `https://www.exostride.tech` (`src/content/site.ts`).
