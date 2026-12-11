# Architecture rules

- Keep package rates, individual design prices, and Pricing image mappings in the shared site data module so pricing and booking entry points stay consistent.- AI project advisor on Pricing page: recommendations come from a backend function that only offers services and prices from the shared site data catalog.
- Invoice records and address books are owner-scoped in Cloud; a database trigger allocates sequential numbers and recalculates totals to prevent tampering.
- Use a shared invoice document model and jsPDF text/table rendering for A4 exports; never rasterize invoice pages.
- User administration uses a JWT-validated, role-checked Cloud function and existing user_roles; deactivation is enforced by account access and auth bans.
- Corporate publishing reuses projects and adds partnerships, insights_articles, and explicitly public site_content; public image uploads stay in private portfolio-media storage and are served only through published-content or staff checks.
- Share motion preferences through useReducedMotion and isolate visual effects in reusable visual components; this keeps reduced-motion changes consistent and pointer effects out of business logic.
- Use Lovable-managed email and its scaffolded auth handler; do not create email queues or cron infrastructure because this project's sending is platform-managed.
- Share session and role reads through AuthProvider, refreshing roles once per navigation or token change; this deduplicates consumers without weakening server-side permission checks or extending role freshness.
- Keep ordered project media and staff-private publication evidence separate; enforce relationship verification in a database trigger and sign media only for eligible published content or active staff, so artwork cannot create unsupported relationship claims.
- Use lazy Motion features only for coordinated browsing and viewer transitions, retaining shared CSS and reduced-motion helpers for ambient effects to avoid competing animation engines.
