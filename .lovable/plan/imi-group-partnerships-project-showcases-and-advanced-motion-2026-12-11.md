# IMI Group: partnerships, project showcases and advanced motion

**Review gate:** This extends—not replaces—the approved corporate redesign. No application, database, DNS, email or live-site changes have been made for this request. Major implementation waits for review. Preserve existing projects, authentication, private media, invoices, enquiries, booking, pricing, AI advisor, Insights and division service boundaries. Publishing requires separate approval.

## 1. Partnerships and Collaborations architecture
**Page title:** OUR PARTNERSHIPS & COLLABORATIONS.
**Intro headline:** “Building Relationships. Creating Impact.”
**Supporting copy:** “Through creative collaborations, institutional engagements and strategic relationships, IMI Group works with organisations, businesses and emerging initiatives to deliver meaningful solutions.”

Create an editorial introduction with large artwork glimpses, animated text and fine connection lines—not a basic logo grid. Retain charcoal, royal blue, tangerine orange and off-white; preserve original artwork colours.

Page order:
1. Introduction with immediate access to selected work.
2. **Confirmed relationships:** published, permission-approved and administrator-verified Strategic Partnerships or Institutional Collaborations only. Show approved scope, optional logos, evidence imagery and related projects. Previously approved partner names do not establish these specific relationship types automatically.
3. **Selected Work & Project Showcases:** evidence-led previews grouped by category, linking to full case studies. Unconfirmed relationships remain project showcases.
4. Optional timeline using confirmed dates only; an accessible text list accompanies connection-line visuals. No speculative relationship map.
5. Partnership enquiry using the existing contact flow.

Six browsing categories:
- Institutional & Organisational Collaborations
- Events & Campaign Projects
- Brand & Commercial Projects
- Technology & Innovation Projects
- Creative & Media Collaborations
- Selected Project Highlights

Categories are not verification labels. Preserve specific source categories as metadata. Highlights is curated across categories, not duplicated records. Filters use URL state, result counts and empty states, preserving Back navigation. Mobile receives an accessible compact selector.

## 2. Classification of the nine project references
All nine initially become **draft project showcases**, verification off. Artwork does not prove a formal contract, endorsement or partnership. Organisation labels must not imply an unconfirmed client relationship.

| # | Organisation / project | Browse category | Initial relationship type | Date treatment |
|---|---|---|---|---|
| 01 | ZIMNA UK — Annual Gala Dinner promotional campaign | Institutional & Organisational | Creative Design Project | Archive past-event artwork; year unknown |
| 02 | CUT CEOs Club — The Next Step Graduates Conference 2026 | Events & Campaign | Event Campaign | 2026 supplied; exact date unknown |
| 03 | CUT CEOs Club — Freshmen Recruitment Campaign | Institutional & Organisational | Event Campaign | Year unknown |
| 04 | Methodist Society on Campus — Greater Outreach Campaign, Hombe Mutara | Events & Campaign | Event Campaign | Year unknown; Community & Events subcategory |
| 05 | Velvet & Bloom — Luxury Virtual Photo Studio Promotional Design | Brand & Commercial | Creative Design Project | Year unknown |
| 06 | Teddy Co — Product Promotional Campaign | Brand & Commercial | Creative Design Project | Supplied concept; year unknown |
| 07 | ARSSA COLL — HOVHYO Promotional Artwork | Creative & Media | Creative Design Project | Year unknown; Creative & Entertainment subcategory |
| 08 | BioInsight.AI — Brand Identity and Logo Showcase | Technology & Innovation | Creative Design Project | Identity artwork, not proof of software delivery; year unknown |
| 09 | Hult Prize / Will Magwenzi — Campus Director Welcome Graphic, 2026 | Institutional & Organisational | Creative Design Project | 2026 supplied; Leadership Communications subcategory |

Use the supplied descriptions and visual directions. Delivered-work lists stay limited to known artwork; omit missing outcomes and dates. Past event artwork is archived, never promoted as upcoming. Sponsor logos never automatically become IMI partners. No invented testimonials, financial results or contractual claims.

## 3. Proposed case-study layout
Extend existing `/portfolio/:slug` pages rather than creating a duplicate portfolio.
- Return to Portfolio or the originating Partnerships filter.
- Name, summary, organisation, category, relationship label and known year; explicit Concept/Archived labels where applicable.
- Large uncropped lead artwork followed by editorial context and confirmed work delivered.
- Multiple images with captions/alt text, readable portrait-poster proportions and optional approved video loaded on interaction.
- Optional confirmed external link, related published projects, previous/next project navigation and enquiry CTA.
- Full-screen viewing with fit/zoom, image count, previous/next, Escape close, focus trapping/restoration and touch navigation. Never distort images or obscure poster text.

Omit unknown fields; do not invent case-study details, links, collaborators or results.

## 4. Administrative content management
Extend current Portfolio and Partnerships managers; preserve roles and existing create/edit/delete, feature, publish and display-order controls.
- Add category, year/date, work delivered, relationship type and optional linked relationship.
- Support all eight types: Strategic Partnership, Institutional Collaboration, Organisational Engagement, Client Project, Event Campaign, Creative Design Project, Technology Project, Media Production Project.
- Administrator-only verification with verifier/date, independent publication permission and clear eligibility feedback. Editors can prepare content, not grant verification.
- Multiple-image uploads with previews, progress, validation, retry, cover selection, reorder, captions/alt text and removal confirmation; optional video and partner logos.
- Staff-private evidence files and permission notes; only specifically permission-approved media appears publicly. Provide draft/public preview.
- Confirm deletion impact; never silently delete shared artwork or existing linked projects.

## 5. Complete animation system
Shared timing: feedback 140–180ms; UI 240–320ms; editorial reveals 500–700ms; stagger 40–80ms with capped total; ambient loops 20–60s. Use consistent decelerating entrances, balanced exits and slow environmental easing.

| Area | Motion direction |
|---|---|
| Entrance and hero | Short logo reveal; staggered headline/text/CTAs; atmospheric transition; layered moon rotation, dynamic light, orbit paths, bounded particles and subtle parallax. Never gate content access. |
| Scroll | Semantic word reveals, paragraph fades, image masks, drawn dividers, real-number counters and staggered work entrances. Give sections varied rhythms. |
| Navigation and pages | Active indicators, underlines, accessible mobile opening/closing and brief fade/directional transitions preserving links, Back and scroll restoration. |
| Division cards | Desktop tilt, light sweep, image depth, secondary-detail reveal and animated arrows. Essential text remains visible with focus/touch equivalents. |
| Portfolio | Coordinated filtering, image entrances, sophisticated overlays, title entry and viewer transitions. Optional pointer lighting on visible desktop cards; artwork stays undistorted. |
| Partnerships | Approved logo entrances, evidence-image reveals, timeline draws and selective connection lines. Any logo rail pauses on hover/focus and has a pause control. |
| Backgrounds | Technical grids for technology, editorial light sweeps for design, cinematic image motion for media and connection motifs for relationships. Avoid repeated effects or decorative glowing orbs. |
| Microinteractions | Fine-pointer magnetic CTAs, hover fills, arrows/icons, loading and form feedback, accordion transitions and scroll progress. Preserve normal cursor and visible keyboard focus. |

Use reusable components and semantic motion/colour tokens. Essential content stays readable and immediately actionable.

## 6. Animation technology recommendations
The inspected React/Vite app already uses CSS animation, IntersectionObserver, requestAnimationFrame, ScrollReveal, TiltCard, CountUp, ScrollProgress, CorporateHeroVisual and a shared reduced-motion hook. Motion/Framer Motion is not installed.

Reuse existing helpers for ambient, hover and scroll effects. Add **Motion for React** with lazy features only where coordinated filtering, menu exits or viewer transitions justify it. No GSAP, Three.js or competing animation engines are needed. Build viewer accessibility on established dialog controls.

## 7. Performance strategy
- Animate opacity/transforms, avoid per-frame layout reads, large blur layers and permanent `will-change`. Pause off-screen/hidden-tab loops and clean up listeners.
- Initial cap: 12 desktop / 5 mobile particles, fewer on constrained devices. Fine-pointer effects only; lighter mobile parallax/lighting and no required tilt.
- Optimise image sizes/formats while retaining poster readability; reserve dimensions, load the lead image eagerly, other media lazily and video only on request.
- Reduced motion disables rotation, parallax, magnetic movement, stagger and autoplay; static content remains available. Offer pause for long-running ambient animation and marquees.
- No scroll-jacking, flashing, custom-cursor replacement or essential hover-only text. Observer-unavailable fallbacks stay visible.
- Test 384px mobile, larger Android-like layouts, desktop, keyboard, focus restoration, Back/filter history, image failures and preference changes. Compare loading, page weight, layout shift and smoothness before/after; do not claim unmeasured performance.

## 8. Updated homepage motion
Preserve hierarchy without overcrowding:
1. Cinematic moon/brand/message/action entrance, leaving a hint of the next section visible.
2. Editorial company introduction and drawn rules.
3. Three divisions with staggered depth and readable service interactions.
4. A small curated set of approved project previews—not all nine posters.
5. Confirmed relationship stories separate from selected collaboration work.
6. Published Insights entrances; no invented articles.
7. Miguel Hore portrait reveal with existing approved biography.
8. Contact feedback preserving actual enquiry status and current email limitations.

## 9. Required metadata and assets
**Artwork received for review:** eight files, grouped into six artwork sets. Three sets can be mapped to the requested references, subject to final title and publication-permission checks:
- **CUT CEOs recruitment:** “Don't Let the Enemy Know Your Next Move” / “Join the CUT CEOs Club” campaign (`20260626_044540_0000.png`). Candidate for reference 03; the artwork does not explicitly identify it as a freshmen campaign.
- **Velvet & Bloom:** “Look Like the Leader You Are” luxury virtual photo studio promotion (`077_287_6959_20260707_031857_0000.png`), matching reference 05.
- **BioInsight.AI:** three identity variations—white-background logo, medical-image composition and black-background logo (`bio_insight.ai_20251203_233618_0003.png`, `_0001.png`, `_0002.png`), matching reference 08. Treat these as one project with three images, not three projects; artwork does not prove a functioning diagnostic platform.

**Additional supplied artwork:** CUT CEOs campus store “Now Open” at Hostel A; Zimbabwe Youth & Varsity CEOs / Ambassador Uebert Angel birthday graphic; and “Minister of Properties and Maintenance” identity artwork. Keep these separate from the nine references pending approved titles and context. Do not infer project dates from filenames or convert organisation/sponsor marks into partner claims.

**Still missing:** ZIMNA UK gala, CUT CEOs graduates conference, Methodist Society outreach, Teddy Co, ARSSA COLL and Hult Prize artwork. The user will add the rest; no unrelated substitutions.

Needed per project: original artwork(s), approved title/organisation spelling, publication permission, captions/alt text, known year/date, delivered work and optional external link/video. Formal relationships additionally need verified classification, approved scope/evidence and optional logo.

Unknown facts may remain empty. Matching assets and publication permission block public artwork release, not draft preparation or motion work after approval. Received files are reviewed only, not published or added to the website. Remaining uploads can follow without delaying review of this plan.

## 10. Implementation sequence
1. Review this plan; map exact assets while preserving records.
2. Add non-destructive metadata, ordered project media and staff-private evidence. Enforce publication/verification server-side with current roles and protections.
3. Extend administration; test create/edit, multi-upload, ordering, publication and administrator-only verification using a temporary test account.
4. Build Partnerships categories and relationship stories; prepare nine drafts without unsupported claims.
5. Extend case studies, accessible full-screen viewing, related work and filtered return navigation.
6. Upgrade motion helpers, navigation, homepage, divisions, Portfolio, Partnerships, Insights and Contact.
7. Test eligibility: unverified relationships excluded; only eligible verified types included; permission required; private evidence/draft media protected; past events not advertised as upcoming. Recheck existing invoice/enquiry flows.
8. Run existing/targeted tests, upload-to-public-read flow, mobile/desktop/reduced-motion checks, performance comparisons, SEO and links. Index only eligible published cases.
9. Review the finished preview before separately approved publishing; no automatic DNS, email or live-site changes.
