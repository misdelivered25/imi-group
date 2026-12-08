# IMI Group corporate redesign and implementation plan

**Approval gate:** no application, database, DNS, or integration changes have been made for this redesign. The published website remains online. Implementation starts only after this plan is approved.

## A–B. Current website audit and existing functionality

### Current foundation
- React 18, Vite, TypeScript, Tailwind, shadcn components, React Router, Helmet metadata, and Lovable Cloud.
- Public pages: Home, About, Services, IMI Design, Portfolio, Gallery, Projects and project details, Pricing, Testimonials, Insights, Contact, Booking, and Payments.
- Working capabilities worth preserving: consultation storage, WhatsApp booking handoff, AI project advisor, authentication and roles, private media administration and client previews, invoice editor/PDF export, customer and business records, and administrator user management.
- Cloud tables already support projects, galleries, media, categories, consultation requests, roles, invoices, and related records. Public and staff access is controlled through RLS policies.
- The current build passes. The live homepage returned successfully with no browser console errors and no horizontal overflow at 384px.

### Main issues to correct
- The visual system is consistent but overly dependent on glass cards, gradients, stock photography, and repeated section patterns. On mobile, the carousel appears before the main message and floating actions compete with hero text.
- Navigation is crowded and does not match the proposed corporate structure. The footer still shows old contact details and inconsistent IMI Technologies branding.
- Contact and newsletter forms simulate success without delivering or storing submissions. The main Admin page displays demonstration metrics and is not itself protected by the workspace authentication guard.
- Insights consists of short teaser cards and “coming soon” modals, not full articles or a publishing system.
- Portfolio content mixes genuine IMI artwork, stock images, concepts, and unverified sample names/testimonials. These must be clearly separated or removed from public view.
- Public Gallery and Portfolio overlap. Gallery file access is now private, so the remaining public gallery presentation is no longer a reliable portfolio experience.
- Canonical URLs, Organization schema, sitemap, and robots.txt still reference `imi-group.lovable.app` instead of the official domain.
- `imigroupzim.com` is already connected and primary; `www.imigroupzim.com` already redirects to it. No domain connection work is needed unless this configuration changes.
- Google Workspace is not active and none of the proposed mailboxes exists. No Lovable sender domain is configured either.

## C. Proposed website architecture

Primary navigation: **Home, About Us, Our Divisions, Portfolio, Partnerships, Insights, Contact Us**. Our Divisions opens IMI Technologies, IMI Media, and IMI Design. Booking and Pricing remain accessible through clear calls to action and footer links.

```text
/                              Home
/about                         Company and Miguel Hore leadership profile
/divisions                     Group capabilities overview
/divisions/technologies        IMI Technologies
/divisions/media               IMI Media
/divisions/design              IMI Design
/portfolio                     Filtered native portfolio
/portfolio/:slug               Verified project showcase
/partnerships                  Verified collaborations and enquiry
/insights                      Article index, search, and categories
/insights/:slug                Full article
/contact                       Enquiry form and contact details
/pricing                       Existing pricing and AI advisor
/book                          Existing consultation workflow
```

Preserve private media, client-preview, invoice, user-administration, authentication, and payment functionality. Consolidate the public Services, Projects, Design, and Gallery pages into the new structure with redirects rather than broken links or deleted data. Existing project and media records will be reused. This consolidation is the only proposed removal of public-facing duplication and is included for explicit approval.

## D. Homepage layout

1. **Hero:** “Engineering Ideas. Creating Impact.” with the supplied supporting statement, Explore Our Solutions and View Our Portfolio actions, and a large moon/planet treatment behind the composition.
2. **Group introduction:** purpose, business model, and how the three divisions complement one another.
3. **Three divisions:** distinct visual cards with concise responsibilities and dedicated-page links.
4. **Featured portfolio:** verified design, media, and technology work with category labels and full-portfolio CTA.
5. **Partnerships:** the four approved names—CUT CEOs, Zimbabwe Youth and Varsity CEOs, DMC, and Moneyfest Enterprises—with only confirmed details and assets.
6. **IMI Insights:** published articles with image, category, date, and author; otherwise an honest empty state rather than fabricated posts.
7. **Leadership:** Miguel Hore’s portrait, role, approved biography, and About link.
8. **Contact CTA:** a strong enquiry section for clients, institutions, and partners.

## E–F. Design system, animation, and interaction

- **Colour:** Charcoal Black `#202124` as the foundation; Royal Blue `#2455A4` for primary actions and technology cues; Tangerine Orange `#F28C28` for selected highlights; white/off-white for readable content; Neutral Grey `#F3F4F6` for supporting surfaces and borders. Invoices remain white and printable.
- **Typography:** retain Sora for corporate headings/navigation and Inter for body/interface text. Add Newsreader only for selected editorial headlines, leadership storytelling, and article titles. Establish measured heading sizes, line lengths, weights, and spacing rather than oversized text everywhere.
- **Art direction:** editorial grids, strong alignment, generous negative space, real project imagery, fine technical rules, and restrained orbital geometry. Reduce glassmorphism and reserve gradients for atmospheric depth.
- **Hero implementation:** optimized local moon artwork, SVG orbital paths, lightweight particles, and subtle layered parallax without a heavy 3D/WebGL dependency.
- **Motion:** transform/opacity reveals through IntersectionObserver, verified-number counters, smooth card feedback, and slow orbital movement. Content remains immediately usable; no scroll-jacking or blocking intro.
- **Accessibility/performance:** static hero and disabled autoplay under reduced motion, visible pause/previous/next controls where carousels remain, keyboard-operable menus and filters, strong focus states, lazy-loaded below-fold images, responsive image sizes, and capped particle density on mobile.

## O. Division positioning and page direction

- **IMI Technologies — engineered digital systems:** software, websites, mobile apps, AI, cybersecurity, digital transformation, consulting, and process digitisation. Use interface details, system diagrams, technical grids, and product showcases.
- **IMI Media — stories, campaigns, and communication:** photography, videography, digital marketing, social management, content, advertising, and corporate media. Use a cinematic project-led layout with photography, video stills, and campaign narratives.
- **IMI Design — graphic design and visual identity:** logos, identity systems, rebranding, posters, flyers, brochures, stationery, social graphics, presentations, digital artwork, and print-ready artwork. Use an editorial studio layout with large previews and curated galleries.
- Do not advertise DTF, sublimation, merchandise manufacturing, packaging production, product branding/manufacturing, or physical printing/production as current services. Print-ready artwork means a design deliverable, not a printing service.

## G. Portfolio and Pixieset plan

- Rebuild Portfolio as a native, branded experience using existing project/category/media records, verified images, filters, project descriptions, and dedicated showcase pages.
- Separate completed client work, internal products, and concepts with explicit labels. Remove unverified sample client claims from public presentation.
- Use the supplied IMI Design × CUT CEOs galleries as genuine sources. Curate approved local previews on IMI pages and link to the complete Pixieset collections; do not scrape galleries or present stock images as client work.
- Prefer dependable outbound gallery links over iframe embedding unless a supported, accessible embed is confirmed during implementation.
- `gallery.imigroupzim.com` is feasible as a future Pixieset Client Gallery subdomain, but Pixieset requires an upgraded Client Gallery or Suite plan. No DNS change will be made without approval. [2](https://help.pixieset.com/hc/en-us/articles/115003790972-Connecting-a-custom-domain-to-Client-Gallery)

## H. Partnerships, Insights, and administration

- Add administrator-managed partnership records for organisation, approved logo, category, description, activity/project, year, images, link, publication state, and display order. Create the four verified partners as draft records until their details and logos are approved.
- Extend the existing workspace with real Partnership, Portfolio, Homepage, Division, Contact-details, and Insights management for admin/editor roles. Protect the main Admin route and replace demonstration metrics with real consultation and content counts.
- Add Insights articles with title, slug, excerpt, body, category, author, featured image/alt text, publication date, status, SEO fields, and related-article selection. Provide featured articles, search, filters, full pages, sharing links, and article metadata.
- Use only published content publicly. Sample articles, if needed for layout review, will be visibly labelled and excluded from the production sitemap.
- Reuse the current media library where practical; keep private client media separate from public portfolio assets.

## I. Contact, Google Workspace, and email architecture

Build one Contact form with name, email, organisation, optional phone, service, subject, message, privacy consent, and a hidden spam field. Service choices will match the brief and never imply printing or merchandise production.

Recommended flow:
1. A server function validates input and enforces length limits, rate limiting, idempotency, and duplicate protection.
2. Store the enquiry and delivery state securely before attempting email.
3. Route Partnerships to `partnerships@imigroupzim.com`, General Enquiry to `info@imigroupzim.com`, and division/service enquiries to `enquiries@imigroupzim.com` once those mailboxes exist.
4. Send the visitor acknowledgement and IMI notification through server-side app email only after a verified sending domain is configured. Never expose SMTP or API credentials in the browser.
5. Show “received” only when storage succeeds; never claim email delivery without confirmed sending. Administrators can review delivery failures and resend.

Google Workspace should host the mailboxes, but it is not a public contact-form API. Use a verified transactional sending subdomain for website notifications while normal replies continue through Workspace. Newsletters and campaigns must use a dedicated marketing provider on `campaigns.imigroupzim.com`, not the transactional enquiry service.

**DNS checklist, without changing records automatically:** preserve current website A/AAAA records; confirm SSL; verify the domain in Google Admin; add Google-supplied MX records; configure Workspace SPF and DKIM; introduce DMARC with monitored policy choices; then add the chosen transactional and marketing providers’ records without overwriting Workspace settings.

## J. SEO plan

- Change every canonical, sitemap, robots, Open Graph, and schema URL to `https://imigroupzim.com`.
- Homepage title: **IMI Group Zimbabwe | Miguel Hore, Founder and CEO**. Use the supplied homepage description.
- Unique titles/descriptions, one clear H1 per page, logical H2/H3 structure, descriptive alt text, internal links, social metadata, and canonical project/article URLs.
- Organization and founder/executive Person schema; Article schema on published Insights; appropriate CreativeWork schema for verified portfolio items.
- Naturally cover Zimbabwean technology, software, web development, digital marketing, graphic design, logo/brand identity, business solutions, and “Miguel Hore IMI Group” without keyword stuffing.
- Sitemap contains only canonical public pages and published content. Admin, authentication, booking confirmation, and client-preview routes remain excluded. Verify indexing rather than promising rankings.

## K. Technical architecture

Keep the existing React/Vite/Tailwind and Lovable Cloud architecture rather than rebuilding. Reuse shared service/pricing data, authentication, role checks, WorkspaceLayout, media storage, consultation records, AI advisor, WhatsApp flows, and invoice tools. Add only focused content tables, server functions, and reusable visual components. Public content reads will be limited to published records; staff writes will use existing role checks and RLS. No secrets or DNS credentials will enter frontend code.

## L. Required assets and missing information

- Approved logos, collaboration descriptions, activities, years, images, and links for the four verified partners.
- Genuine technology/product screenshots, media photography/video stills, project descriptions, and permission to publish them.
- Approved company history milestones and founder biography facts; the existing portrait can be reused.
- Real article drafts, authors, dates, and imagery, or clearly labelled development samples.
- Approved social-profile URLs, privacy wording, Pixieset subscription access, Google Workspace setup, and sender-domain verification.

## M. Implementation phases and complexity

1. **Audit and design system — Medium:** tokens, typography, components, content inventory, asset map, and protected-admin correction.
2. **Homepage and corporate structure — High:** homepage, About/leadership, navigation, three distinctive division pages, redirects, and responsive motion.
3. **Portfolio and content — High:** native portfolio, Pixieset links, Partnerships, Insights, and workspace CMS.
4. **Contact and email — High, externally dependent:** secure enquiries, admin tracking, Workspace routing, acknowledgements, and notification testing after setup.
5. **SEO and launch — Medium:** structured data, canonical migration, sitemap, security/performance/accessibility checks, broken-link testing, and launch validation.

Each phase includes desktop/mobile browser checks and targeted tests for permissions, prices, form rules, and publishing states. Existing data will be backed up by additive migrations and no destructive schema changes are planned.

## N. Limitations and risks

- Email notifications cannot be confirmed until Workspace mailboxes and a verified sending domain exist; stored enquiries can be completed first.
- Pixieset custom domains require a paid eligible plan, and embedding may be restricted; native previews plus full-gallery links avoid that dependency.
- Missing genuine imagery limits how much of the final design can be completed without labelled placeholders.
- Social crawlers and search engines must be checked after publishing because this is a client-rendered application.
- The existing public site will remain available throughout development. Final launch requires approval after form, mobile, desktop, security, SEO, performance, and broken-link checks pass.
