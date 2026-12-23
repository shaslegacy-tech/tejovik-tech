# TejoVik Technology Website

A responsive Next.js website for TejoVik, positioned as a full-service software development and technology partner.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## SEO and production checks

- Route metadata, canonical URLs, Open Graph/Twitter cards and structured data are defined in the App Router.
- `/robots.txt`, `/sitemap.xml` and `/llms.txt` expose crawl, sitemap and AI-readable site information.
- Production security response headers are configured in `next.config.ts`.
- Run `npm run lint`, `npx tsc --noEmit` and `npm audit` before deployment.

## Main stack
- Next.js 15 / React 18 / TypeScript
- Tailwind CSS
- Framer Motion
- Lucide icons

See `REDESIGN-NOTES.md` for the brand direction, homepage structure and production checks.

## Contact form email delivery (Resend)

The contact form sends enquiries through the Resend API from the server-side route at `app/api/contact/route.ts`. The Resend API key is never exposed to the browser.

1. Create a Resend account and generate an API key: https://resend.com/api-keys
2. Verify `tejovik.com` (or another domain you control) in Resend and complete the DNS records Resend provides.
3. Copy `.env.example` to `.env.local` and set:
   - `RESEND_API_KEY` to your private Resend API key.
   - `CONTACT_FROM_EMAIL` to a sender address on the verified domain, e.g. `TejoVik Website <website@tejovik.com>`.
   - `CONTACT_TO_EMAIL` to `tech-info@tejovik.com` (optional; this is the default).
4. Add the same environment variables in your hosting provider's production environment settings. Do not commit `.env.local` or expose the API key in client-side code.
5. Redeploy and submit a test enquiry. Confirm that it arrives at `tech-info@tejovik.com` and that replying uses the visitor's email address.

Until the environment variables and verified sender are configured, the API returns a service-unavailable response and the form displays a clear error with the direct email fallback. A successful response is returned only after Resend accepts the email request.
