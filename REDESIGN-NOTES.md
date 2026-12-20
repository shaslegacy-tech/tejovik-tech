# TejoVik homepage redesign — reference-led hybrid direction

## Design implementation
- Rebuilt the homepage around the supplied reference: dark navy hero, large dashboard/laptop artwork, compact industry strip, pastel service cards, capability/process band, featured project cards and dark project CTA.
- Added a new geometric TejoVik brand mark and used editable text for the wordmark.
- Added custom generated hero artwork at `public/hero/tejovik-dashboard.png`.
- Built project-card interface artwork in CSS rather than using unrelated stock photography.
- Added responsive layouts for tablet and mobile widths.
- Updated metadata, Open Graph artwork and app icon.

## Content integrity
- Project cards use the named initiatives Ojasya Biopharma, Little Home School and Maruti Niwas CHS with descriptive, non-performance claims.
- Industry labels describe capability areas, not claimed client relationships.
- No client logos, testimonials, ratings or delivery statistics are fabricated.
- Public contact details updated: tech-info@tejovik.com, +91-9935232465, secondary email shas.legacy@gmail.com, GitHub shaslegacy-tech, and LinkedIn /in/shashi-kant-ojha-mern.
- Social links are generic placeholders and should be replaced with official TejoVik profile URLs.

## Validation
- Full Next.js build and TypeScript checks could not be completed in this environment because dependency installation timed out and required packages are not present.
- Run `npm ci`, `npm run build`, then `npm run dev` locally before deployment.

## About page redesign (December 2026)
- Rebuilt `/about` with the same premium hybrid visual language as the homepage.
- Added a dark branded hero, company introduction, capability cards, purpose/mission/vision, values, delivery approach and contact CTA.
- Removed unverified team biographies, company-history milestones, partner logos and numerical claims from the About page rather than presenting placeholder information as fact.
- Reused the custom dashboard artwork and TejoVik brand mark already in `public/`.
- Added responsive About-page styles to `app/globals.css`.
- Production build remains unverified in this environment because `npm ci` timed out.

## Work / Portfolio update
- Added `/work` portfolio overview with custom CSS-built project preview artwork.
- Added static project detail routes for Ojasya Biopharma, Little Home School, and Maruti Niwas CHS.
- Updated the primary navigation and homepage work links to open the portfolio routes.
- Project descriptions are intentionally factual and avoid unverified metrics, testimonials, or client outcome claims.


## Blog / Insights update
- Added `/blog` editorial insights hub with category filters and search.
- Added four original technical articles and static article routes under `/blog/[slug]`.
- Content uses month-only editorial dating and avoids fabricated author identities, customer claims or metrics.
- Contact CTA routes to `/contact`; no fake newsletter subscription behavior is shown.

## Contact page update
- Rebuilt `/contact` with a dark discovery hero and light enquiry section.
- Added required name, email and project-details fields; optional company, service type and budget fields.
- Form prepares a `mailto:tech-info@tejovik.com` message and clearly tells visitors that they must review and send it themselves.
- The unused contact API route now returns HTTP 501 until a real email provider or persistence layer is configured; it no longer reports false success.
- Confirm the public enquiry address before launch.

### Contact section visual refinement
- Reworked the Get in Touch area to align with the site's navy/blue/violet visual system.
- Added a centered section introduction, dark contact-information panel, and cleaner white form card on a soft blue-grey canvas.
- Standardized form field styling, focus states, spacing, and responsive behavior while preserving the existing mailto enquiry flow.


## Public contact profile update
- Updated the primary enquiry email to `tech-info@tejovik.com` in the contact form and footer.
- Added phone dial link `+91-9935232465` and secondary email `shas.legacy@gmail.com`.
- Added official GitHub and LinkedIn profile links to the contact section and footer.
- Contact form continues to prepare a `mailto:` enquiry; automatic sending is not configured.


## Official location update
- Updated Contact page location card to CBD Belapur, Navi Mumbai, Maharashtra, India.
- Updated footer location to match.
