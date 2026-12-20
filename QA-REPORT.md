# TejoVik Website QA Report

## Completed in this pass
- Reviewed the App Router page inventory and internal navigation targets.
- Added page-level canonical metadata for the main routes and dynamic project/article pages.
- Removed the inherited root canonical URL so child routes do not all point to the homepage.
- Added `sitemap.ts` covering static routes, portfolio detail pages and insight articles.
- Added `robots.ts` allowing public pages and disallowing `/api/` from crawling.
- Reworked footer navigation to use real site destinations and removed generic social-profile links and non-functional legal labels.
- Removed unused legacy components containing unverified testimonial, team, timeline and partner claims.
- Checked local image references and internal route links; no missing references were found in the active source scan.
- TypeScript/TSX source syntax parsing passed.

## Not verified in this environment
- A production build could not be run because the extracted dependency installation was incomplete (`next` executable unavailable). `npm ci` did not complete within the available execution window.
- Browser-based desktop/tablet/mobile visual testing and Lighthouse measurements were not available here.
- The contact form currently prepares a `mailto:` enquiry. It does not send or store submissions automatically. The API route intentionally returns HTTP 501 until a real delivery/storage provider is configured.

## Before production launch
1. Run `npm ci` and `npm run build` in a network-enabled local environment.
2. Verify the updated public contact details: tech-info@tejovik.com, +91-9935232465, shas.legacy@gmail.com, and the supplied GitHub/LinkedIn profiles.
3. Test all routes at desktop, tablet and mobile widths.
4. Submit a contact enquiry and confirm the visitor's email client opens as expected.
5. Connect a real email provider or CRM if automatic enquiry delivery is required.
6. Verify domain ownership in Google Search Console and submit `/sitemap.xml`.


## Contact form email integration
- Replaced the `mailto:`-only submit action with a server-side Resend API integration.
- Added server-side input validation, HTML escaping, a honeypot field, and provider error handling.
- Added `.env.example` and `CONTACT-EMAIL-SETUP.md` with deployment instructions.
- Delivery remains inactive until a Resend API key and verified sender are configured in the environment.
