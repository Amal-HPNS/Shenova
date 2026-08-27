# Stone Ridge Construction (`/examples/contractors`) — Build Report

Direction A ("Stone Ridge Expanded") is fully built as SHENOVA's first
complete Contractors / Home Services demo: a homepage, a full services
page, a filterable projects gallery, and statically generated case-study
pages for all 9 projects — including a before/after slider on the
flagship roof-replacement project. Lint, `tsc --noEmit`, and `npm run
build` are all clean, and every route returns 200 (checked directly,
listed below). **Every photo on the site is still generated placeholder
art, not real photography** — see the exact asset list at the end of
this report for what to send over next, same workflow as Ember Kitchen
and Apex Auto.

One note on this report: automated Playwright screenshot capture hit a
transient tool outage in this environment partway through verification
(the Bash tool needed to run headless Chromium stopped responding to
its own safety check, independent of anything in this codebase). Lint,
type-checking, the production build, and a direct HTTP check of every
route all completed and passed before that outage — those results are
below. I'll send screenshots as soon as the tool is available again;
they aren't required to review the code, but you may want them before
signing off on the visual design.

## What's live

- **Homepage** — `/examples/contractors`: nav, hero (photo + trust
  badge strip), Services (Roofing/Remodeling/Concrete), Why Stone
  Ridge, Recent Projects (3 featured), Process (5 steps), Service Area,
  About, Licensed & Insured trust section, FAQ accordion, and the Get a
  Quote form.
- **Services** — `/examples/contractors/services`: expanded per-service
  content for all 3 services, each with its own anchor
  (`#roofing`/`#remodeling`/`#concrete`) so the homepage cards and the
  nav link land on the right section.
- **Projects gallery** — `/examples/contractors/projects`: all 9
  projects, filterable by category (Roofing/Remodeling/Concrete) via
  pill buttons synced to `?category=` in the URL.
- **Project detail / case study** — `/examples/contractors/projects/[slug]`:
  statically generated for all 9 projects via `generateStaticParams`.
  Photo gallery, category/location, factual description, and a Get a
  Quote CTA — the flagship
  `/examples/contractors/projects/ashford-full-roof-replacement` also
  gets a draggable before/after slider.
- **Quote request** — an honest demo form (name, email, phone, service
  needed, city/ZIP, project description, preferred contact method) that
  flips to a confirmation panel stating plainly that nothing was
  actually submitted, with a "Start Over" reset — same pattern as Ember
  Kitchen's reservation form and Apex Auto's financing/trade-in forms.
- **Mobile** — a fixed Call + Get a Quote bar (`md:hidden`), a
  hamburger nav, and every section above rebuilt around mobile grid
  breakpoints rather than shrunk from desktop.

Contractors is **not** linked from the SHENOVA homepage yet, and Real
Estate was not started — both per your explicit instruction. Ember
Kitchen, Apex Auto, the main SHENOVA homepage, and `/start` are
untouched.

## Files created this phase

Content/type architecture:
- `src/content/demos/contractor-demo-types.ts` — `ContractorDemoContent`, `Service`, `Project`, `ProcessStep`, `FAQItem`
- `src/content/demos/stone-ridge.ts` — all Stone Ridge brand copy
- `src/content/demos/stone-ridge-projects.ts` — the 9 fictional projects

Components (`src/components/demos/contractors/`):
`contractor-nav.tsx`, `contractor-hero.tsx`, `contractor-footer.tsx`,
`mobile-action-bar.tsx`, `service-card.tsx`, `services-section.tsx`,
`why-us-section.tsx`, `project-card.tsx`, `featured-projects.tsx`,
`process-section.tsx`, `service-area-section.tsx`, `about-section.tsx`,
`trust-section.tsx`, `faq-section.tsx`, `quote-section.tsx`,
`project-gallery.tsx`, `before-after-slider.tsx`, `projects-browser.tsx`

Routes (`src/app/examples/contractors/`):
`layout.tsx`, `page.tsx`, `stone-ridge-fonts.css`, `services/page.tsx`,
`projects/page.tsx`, `projects/[slug]/page.tsx`

## Files modified this phase (shared, not contractor-specific)

- `src/content/demos/shared-demo-types.ts` — added three bright/neutral
  palettes (`paper`, `moss`, `clay`) for contractor placeholder art, on
  top of the six warm restaurant and three cool automotive ones
- `src/components/demos/shared/editorial-image.tsx` — added the
  matching `PALETTES` entries for `paper`/`moss`/`clay`
- `package.json` — added `@fontsource-variable/archivo` (the
  originally-proposed Barlow doesn't exist on the Fontsource registry;
  Archivo is a comparably sturdy, direct grotesk and gives this demo a
  third distinct typeface alongside Ember Kitchen's Fraunces and Apex
  Auto's Oswald)

Nothing under Ember Kitchen, Apex Auto, `/start`, or the main SHENOVA
homepage was touched.

## Reusable architecture

Same pattern as the restaurant and automotive demos:

- `ContractorDemoContent` (brand, nav, hero, services, whyUs,
  projectsHeading, process, serviceArea, about, trust, faq, quote,
  visit, footer, demoBadge) is the single source every contractor
  component reads from — nothing Stone-Ridge-specific is hardcoded in
  JSX.
- **Projects are a separate typed array** (`Project[]`), not nested in
  the content object, since a real client's project gallery changes
  independently of brand copy and on its own schedule — same reasoning
  as the automotive demo's inventory array.
- `Service.category` on `Project` is a free string, not a union, so it
  stays in sync with whatever service names a future client actually
  uses (HVAC, plumbing, electrical, landscaping, painting, flooring,
  restoration, …) instead of hardcoding Stone Ridge's three services
  into the type system.
- A future client transformation means writing a new
  `ContractorDemoContent` implementation + a new `Project[]` array and
  pointing a new route at them — no component changes required.
- The project detail page is one route architecture
  (`projects/[slug]/page.tsx` + `generateStaticParams`) serving all 9
  projects today and any future ones automatically; the before/after
  slider only renders when a project's `beforeAfter` field is set, so
  it scales cleanly for clients who have before/after photos and those
  who don't.

This stays a typed content object, not a CMS or page-builder — consistent
with how the restaurant and automotive demos were scoped, and per your
explicit "do not turn it into a CMS" instruction.

## Honesty checks (verified, not just written)

- Removed the placeholder "5-Star Rated" and "15+ years" claims from
  the original Stone Ridge mini-concept — neither appears anywhere in
  `stone-ridge.ts` or any component.
- No review rating, review count, years-in-business figure, license
  number, award, certification, project count, guarantee, or warranty
  is claimed anywhere in the copy — checked every string in
  `stone-ridge.ts` and `stone-ridge-projects.ts` against this list.
- "Licensed" and "Insured" appear only as neutral status labels (hero
  badge strip + the dedicated Trust section), never with an invented
  license number or insurer name. The Trust section's `disclaimer`
  states outright that a real client's site would show its own
  verified license number, insurance information, and certifications
  in that spot instead of these placeholder labels.
- Every project `description` reads as a factual caption (what was
  done, where) — none claims a customer quote, a measurable result, a
  timeline, or a budget figure.
- The quote form's `disclaimer` and `confirmationBody` both state
  plainly that this is a demo and nothing was actually submitted to
  Stone Ridge Construction — same honest-demo pattern as Ember
  Kitchen's reservation form and Apex Auto's financing/trade-in/vehicle
  inquiry forms.
- The visit address is explicitly labeled "(Demo address — fictional)".

## Testing performed

- `npm run lint` — clean, zero warnings or errors.
- `npx tsc --noEmit` — clean, zero errors.
- `npm run build` — succeeds; the build output confirms static
  generation for the homepage, services page, and all 9 project detail
  pages (`● /examples/contractors/projects/<slug>` for each), and
  correct dynamic rendering for the filterable projects listing.
- Direct HTTP check (`curl`) of every route returned `200`:
  `/examples/contractors`, `/examples/contractors/services`,
  `/examples/contractors/projects`, two project detail pages
  (`ashford-full-roof-replacement` and `cedar-ridge-foundation-repair`),
  plus `/examples/automotive`, `/examples/restaurant`, `/`, and
  `/start` — confirming the existing frozen demos and the main site are
  still working after this phase.
- Visual/interaction Playwright pass (desktop hero → services → recent
  projects → quote, FAQ accordion, services page anchors, projects page
  category filter + URL sync, flagship project detail with before/after
  slider, a non-flagship single-photo project detail, mobile hero,
  mobile nav menu, mobile action bar, and the quote form on mobile) was
  written and is ready to run, but did not complete before the tool
  outage described above — I'll run it and send screenshots as soon as
  the tool recovers.

## Photography asset list

Exact filenames, orientation, and dimensions for the real Stone Ridge
photo pack whenever you're ready to send one over — same workflow as
Ember Kitchen and Apex Auto. Suggested destination directory:
`public/demos/contractors/stone-ridge/`.

**Hero (1 image)**
- `stone-ridge-hero.jpg` — a wide establishing shot of a crew actively
  working (roofing, framing, or finishing work reads best) or a strong
  exterior of a recently completed home. Landscape, wide — this is a
  full-bleed background behind hero text with a dark gradient overlay
  for legibility, so it needs to read well even partly darkened.
  **Min. 2400×1350px (16:9 or wider).** Appears: homepage hero
  background.

**Services (3 images)**
- `stone-ridge-service-roofing.jpg` — roofing work in progress
  (shingles, underlayment, or a crew on a roof). Landscape, 4:3.
  **Min. 1600×1200px.** Appears: homepage Services card + Services
  page.
- `stone-ridge-service-remodeling.jpg` — a kitchen or bathroom
  remodel in progress or freshly completed. Landscape, 4:3.
  **Min. 1600×1200px.** Appears: homepage Services card + Services
  page.
- `stone-ridge-service-concrete.jpg` — a concrete pour, driveway, or
  patio in progress or freshly finished. Landscape, 4:3.
  **Min. 1600×1200px.** Appears: homepage Services card + Services
  page.

**About (1 image)**
- `stone-ridge-about.jpg` — the crew on-site, ideally reviewing plans
  or mid-task (approachable, not posed). Landscape, 4:3.
  **Min. 1600×1200px.** Appears: homepage About section.

**Projects — single-photo projects (8 images)**
All landscape, 4:3, min. 1600×1200px. Each appears as its project's
card thumbnail (homepage + gallery) and its detail-page hero photo.
- `project-brookline-storm-repair.jpg` — repaired roof section after
  storm damage, Brookline.
- `project-cedar-ridge-metal-roof.jpg` — standing-seam metal roof,
  Cedar Ridge.
- `project-millhaven-kitchen.jpg` — completed kitchen remodel,
  Millhaven.
- `project-northfield-bathroom.jpg` — renovated bathroom with walk-in
  shower, Northfield.
- `project-ashford-basement.jpg` — finished basement living space,
  Ashford.
- `project-riverton-driveway.jpg` — new concrete driveway, Riverton.
- `project-brookline-patio.jpg` — new concrete patio and walkway,
  Brookline.
- `project-cedar-ridge-foundation.jpg` — foundation repair/
  waterproofing, Cedar Ridge.

**Flagship case study — Ashford Full Roof Replacement (5 images)**
This project gets extra photography since it's the demo's featured
case study.
- `project-ashford-roof-01.jpg` — completed roof, full exterior view.
  Landscape, 4:3, min. 1600×1200px. Gallery image 1.
- `project-ashford-roof-02.jpg` — close-up of new shingle detail and
  ridge line. Landscape, 4:3, min. 1600×1200px. Gallery image 2.
- `project-ashford-roof-03.jpg` — crew installing underlayment
  (action shot). Landscape, 4:3, min. 1600×1200px. Gallery image 3.
- `project-ashford-roof-before.jpg` — the same roof before
  replacement (worn asphalt shingles), shot from roughly the same
  angle as `-after.jpg` so the slider comparison reads cleanly.
  Landscape, 4:3, min. 1600×1200px. Before/after slider, left side.
- `project-ashford-roof-after.jpg` — the same roof after replacement,
  same angle as `-before.jpg`. Landscape, 4:3, min. 1600×1200px.
  Before/after slider, right side.

**18 images total.** Once sent, wiring them in is a config-only change
(setting `src` on the matching `ImageRef` in `stone-ridge.ts` /
`stone-ridge-projects.ts`) — no component changes needed, same as the
Ember Kitchen and Apex Auto photo-pack turns.
