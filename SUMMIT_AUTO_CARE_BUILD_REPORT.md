# Summit Auto Care — Build Report

**Date:** 2026-08-27
**Status:** Complete and self-QA'd. Built entirely with generated placeholder art (no photography exists yet — see the asset list below). **Not linked from the SHENOVA homepage yet**, per your instruction — stopping here for review.

A quick note on how this got built: your brief came in through the `/design` slash command, which normally seeds a Claude-Design mockup canvas (an isolated preview artboard, not real code). That mechanism doesn't fit what you actually asked for — a real, working Next.js addition to the SHENOVA codebase with routes that return 200, lint/typecheck/build validation, and functional testing — so I set it aside and built this the same way as every other SHENOVA demo: real TypeScript routes, real content architecture, integrated into the existing app. Flagging that judgment call now since it wasn't stated up front.

---

## 1. Final design summary

Summit Auto Care is a general automotive **repair and maintenance shop** — not a dealership. No inventory, no vehicle listings, no financing or trade-in flow (that's Apex Auto's model). The whole site is organized around problems, completed work, and getting an estimate.

**Visual identity**, deliberately distinct from every other demo:
- **Typography:** Space Grotesk (headings) — not used by any other SHENOVA demo (Apex Auto: Oswald, Stone Ridge: Archivo, Harlow: Inter, Rowan Studio: Newsreader) — paired with the site-wide Plus Jakarta Sans for body text.
- **Palette:** steel-navy primary (`#1F3A5C`, hover `#16293F`), amber/safety-orange accent (`#D9822B`, hover `#BF701E`) reserved for CTAs and highlights, a cool light gray-blue page background (`#F4F6F7`), and a deep navy (`#0F1D2A`) for the hero scrim and the Request Service section — for contrast and a "capable, premium-enough" feel without tipping into a racing or exotic-shop look.
- This is cooler and lighter than Apex Auto's black-and-red dealership identity, warmer service-card tones than a plain corporate SaaS blue, and nowhere near a cheap-flyer aesthetic. It reads as a shop, not a lot.

**Homepage structure** (in order): Nav → Hero (Request Service + Call Now) → Services (curated 6 of 8) → Common Problems (symptom-first entry points) → Why Choose Us → Recent Work (before/after-capable) → How It Works (4-step process) → About → Trust/Credentials (conservative) → Visit (hours, address, directions) → FAQ → Request Service form → Final CTA → Footer.

## 2. Routes created

- `/examples/automotive-services` — homepage
- `/examples/automotive-services/services` — full services page (all 8 services, alternating layout)
- `/examples/automotive-services/work` — filterable completed-work gallery
- `/examples/automotive-services/work/[slug]` — 9 statically-generated work detail pages (via `generateStaticParams`)

The estimate flow lives as a homepage section (`#request-service`), the same pattern Stone Ridge Construction uses for its quote form — "equivalent" per your brief rather than a separate route, since a single well-built section does the job without adding a redundant page.

## 3. Files created

**Content/types** (`src/content/demos/`):
- `automotive-service-demo-types.ts` — the reusable `AutomotiveServiceDemoContent` interface, plus `AutomotiveService`, `CommonProblem`, `WorkExample`, `ProcessStep`, `FAQItem`
- `summit-auto-care.ts` — all Summit brand copy/content
- `summit-auto-care-work.ts` — the 9-job `WorkExample[]` array (separate file, same reasoning as Stone Ridge's projects array — a work gallery changes independently of brand copy)

**Components** (`src/components/demos/automotive-services/`, 17 files): `summit-nav.tsx`, `summit-footer.tsx`, `summit-hero.tsx`, `summit-mobile-action-bar.tsx`, `services-section.tsx`, `service-card.tsx`, `common-problems-section.tsx`, `why-us-section.tsx`, `featured-work.tsx`, `work-card.tsx`, `process-section.tsx`, `about-section.tsx`, `trust-section.tsx`, `visit-section.tsx`, `faq-section.tsx`, `request-service-section.tsx`, `final-cta-section.tsx`, `before-after-slider.tsx`, `work-gallery.tsx`, `work-browser.tsx`

**Routes** (`src/app/examples/automotive-services/`): `layout.tsx`, `page.tsx`, `summit-auto-care-fonts.css`, `services/page.tsx`, `work/page.tsx`, `work/[slug]/page.tsx`

**Package**: added `@fontsource-variable/space-grotesk` to `package.json`/`package-lock.json`.

## 4. Existing files modified

- `src/content/demos/shared-demo-types.ts` — **additive only**: added a new `EditorialVariant` family (`slate` / `azure` / `amber`) with a doc comment explaining it. Every prior variant entry is untouched.
- `src/components/demos/shared/editorial-image.tsx` — **additive only**: added matching `PALETTES` entries for `slate`/`azure`/`amber`. Every prior palette entry is untouched.

Nothing else existing was touched. `src/app/examples/automotive/` (Apex Auto), `what-we-build.tsx`, `portfolio.tsx`, the SHENOVA homepage, `/start`, and every other demo are unmodified — confirmed both by review and by the regression tests below.

## 5. Reusable architecture

`AutomotiveServiceDemoContent` is a plain typed content object, same philosophy as every other SHENOVA demo — no CMS, no page-builder schema. A future collision shop, smog shop, brake/tire specialist, or detailing shop is a **new content file** implementing this same interface (plus its own `WorkExample[]` array), pointed at a new route. None of the 17 components need to change.

Concretely: `services.items` is just an array — a collision shop adds `{ slug: "collision-repair", name: "Collision Repair & Paint", ... }` and it renders through the existing `ServiceCard`/services page with zero code changes. Same for `commonProblems.items`, `whyUs.points`, and `summit-auto-care-work.ts`'s `WorkExample[]`.

## 6. Services implemented

8 services, each with a slug, short description, and 3 factual highlights (never a warranty/guarantee claim): Diagnostics, Brake Service, Engine Repair, AC & Heating, Oil & Maintenance, Suspension & Steering, Electrical Repair, Tire Service. The homepage shows a curated 6; the Services page shows all 8. Summit itself doesn't offer collision or smog work — a deliberate content choice to keep this demo's own claims honest, not a limit of the architecture (see below).

## 7. Request-service/estimate flow

Lives at `/examples/automotive-services#request-service`, dark-navy section for visual weight. Collects: vehicle year (dropdown)/make/model, service needed (dropdown), a free-text problem description, an **optional** preferred date, then name/phone/email. Verified by an automated check that the form's HTML contains none of: SSN, VIN, driver's license, credit/card number, or insurance policy information. Submitting flips to a `role="status"` confirmation that explicitly says nothing was actually submitted — same honest-demo pattern as every other SHENOVA form — with a "Start Over" reset.

## 8. Collision-shop reuse

A collision shop transformation would: add `Collision Repair`, `Body Work`, `Paint`, `Dent Repair` entries to `services.items`; add matching `WorkExample` entries with `beforeAfter` pairs (the architecture already supports this — used here for the brake job and the alternator job); optionally add an "insurance assistance" paragraph to `about` or a new content field — written as informational only, never claiming a specific insurer partnership. No component changes required.

## 9. Smog/mechanic reuse

A smog/emissions shop transformation would: add a `Smog Check & Emissions Testing` service entry; add matching `CommonProblem` entries ("Failed smog check", "Check engine light before renewal"); the existing Visit/Hours/Directions/Call Now section and mobile action bar already cover everything the brief asked for there. No fabricated STAR certification exists anywhere — a real client would need to add their own verified badge to `trust.badges`.

## 10. Mobile behavior

Mobile gets its own 3-button sticky action bar (Call / Directions / Request Service) — one more button than Stone Ridge's 2-button bar, matching the brief's explicit call-out that a shop customers drive to needs Directions as a first-class action. The SHENOVA badge is offset (`bottom-20`) so it never overlaps the bar. Forms use large tap targets and native `<select>`/`<input type="date">` controls. Services/work grids collapse to a single column below `sm`, alternating service-page layout collapses to stacked below `lg`. Confirmed via full-page screenshots at 390×844.

## 11. Honesty/demo safeguards

No content anywhere claims a Google rating, review count, years-in-business figure, customer count, ASE/BAR/STAR/OEM certification, insurance-company partnership, award, warranty, guarantee, license number, or BBB status. The Trust section uses only neutral labels ("Licensed Shop", "Locally Owned") with an explicit disclaimer that a real client's site would show its own verified credentials there instead. No testimonials of any kind. Work descriptions read as factual captions ("Worn front pads and scored rotors replaced with new components"), never a measurable outcome claim.

## 12–14. Lint, TypeScript, build

- `npm run lint` — **pass**, no warnings.
- `npx tsc --noEmit` — **pass**.
- `npm run build` — **pass**. All 4 Summit routes generated (2 static, 1 dynamic-with-params, 9 statically pre-rendered work-detail pages via `generateStaticParams`).

## 15. Functional testing results

25/25 automated checks passed, covering: services page anchors and "Request [service]" CTAs; common-problem cards routing to the correct service anchor; work gallery filtering (URL-synced) and count updates; work detail gallery (thumbnails, prev/next, active-state); before/after slider present only on jobs with a `beforeAfter` pair (verified both present and absent cases); the full request-service form fill-through-submit-through-confirmation-through-reset cycle; the forbidden-field check (no SSN/VIN/license/payment/insurance-policy markup anywhere in the form); the Directions link (opens Maps in a new tab); the SHENOVA badge; and — critically — confirmation that the SHENOVA homepage's "Auto & Dealerships" row is completely unchanged and Summit is mentioned nowhere on it yet.

Console/hydration check: zero console errors, zero warnings, zero page errors across all 5 Summit routes.

Full regression: every existing route (`/`, `/start`, all 5 other demos and their sub-pages) still returns 200.

**One real bug found and fixed during QA:** I initially wired `src` paths into every `ImageRef` as if photography already existed, which 404'd every image (0×0 `naturalWidth`) once real `next/image` tried to load nonexistent files. Caught it with the same broken-image sweep used on every prior photography QA pass, then corrected it — all 26 image slots now correctly render generated placeholder art (no `src` set), per your instruction to build with placeholders first. Re-ran the full image-integrity sweep after the fix: zero broken images across all 3 breakpoints × 4 routes.

## 16. Desktop/tablet/mobile screenshots

Attached: desktop homepage (full), mobile homepage (full), tablet homepage (full), services page (tablet), and a work detail page showing the gallery + before/after slider (desktop).

## 17. Full photography asset list

All paths are relative to `public/demos/automotive-services/summit-auto-care/`. Every image slot currently renders generated placeholder art — setting `src` on the matching `ImageRef` in `summit-auto-care.ts` / `summit-auto-care-work.ts` is the only change needed to swap in a real photo.

| Filename | Depiction | Orientation / Aspect | Recommended Resolution | Appears | Unique / Reusable |
|---|---|---|---|---|---|
| `hero-shop-bay.jpg` | Technician working on a vehicle on a lift in the service bay | Landscape, wide (full-bleed hero) | 2400×1350+ | Homepage hero | Unique |
| `service-diagnostics.jpg` | Scan tool connected to a vehicle's OBD port | Landscape 4:3 | 1200×900 | Services grid + page | Unique |
| `service-brakes.jpg` | Installing a brake caliper/rotor | Landscape 4:3 | 1200×900 | Services grid + page | Unique |
| `service-engine.jpg` | Open engine bay, technician working | Landscape 4:3 | 1200×900 | Services grid + page | Unique |
| `service-ac-heating.jpg` | Servicing AC system under the hood | Landscape 4:3 | 1200×900 | Services grid + page | Unique |
| `service-oil-maintenance.jpg` | Draining oil during a service | Landscape 4:3 | 1200×900 | Services grid + page | Unique |
| `service-suspension.jpg` | Inspecting front suspension on a lift | Landscape 4:3 | 1200×900 | Services page (not homepage grid) | Unique |
| `service-electrical.jpg` | Testing battery/charging system | Landscape 4:3 | 1200×900 | Services page (not homepage grid) | Unique |
| `service-tires.jpg` | Mounting a tire onto a wheel | Landscape 4:3 | 1200×900 | Services page (not homepage grid) | Unique |
| `about-shop-team.jpg` | Technicians reviewing a diagnostic report in the shop | Landscape 4:3 | 1200×900 | Homepage About section | Unique |
| `work-brake-job-01.jpg` | New pad/rotor installed on a sedan | Landscape 4:3 | 1200×900 | Homepage Recent Work + gallery main | Unique |
| `work-brake-job-02.jpg` | Close-up of installed caliper/rotor | Landscape 4:3 | 1200×900 | Work detail gallery only | Unique |
| `work-brake-job-03.jpg` | Torquing a wheel after brake service | Landscape 4:3 | 1200×900 | Work detail gallery only | Unique |
| `work-brake-job-before.jpg` | Worn pad/scored rotor, pre-service | Landscape 4:3, **same framing as -after** | 1200×900 | Before/after slider | Unique |
| `work-brake-job-after.jpg` | New pad/rotor, post-service | Landscape 4:3, **same framing as -before** | 1200×900 | Before/after slider | Unique |
| `work-diagnostics.jpg` | Scan tool on a hatchback | Landscape 4:3 | 1200×900 | Work gallery + detail | Unique |
| `work-timing-belt.jpg` | Timing belt/water pump service on an SUV | Landscape 4:3 | 1200×900 | Homepage Recent Work + gallery | Unique |
| `work-ac-repair.jpg` | Recharging a sedan's AC system | Landscape 4:3 | 1200×900 | Work gallery + detail | Unique |
| `work-alternator-01.jpg` | New alternator installed on a truck | Landscape 4:3 | 1200×900 | Homepage Recent Work + gallery main | Unique |
| `work-alternator-02.jpg` | Testing charging system post-repair | Landscape 4:3 | 1200×900 | Work detail gallery only | Unique |
| `work-alternator-before.jpg` | Corroded battery terminal | Landscape 4:3, **same framing as -after** | 1200×900 | Before/after slider | Unique |
| `work-alternator-after.jpg` | Clean new battery/terminal | Landscape 4:3, **same framing as -before** | 1200×900 | Before/after slider | Unique |
| `work-struts.jpg` | New front strut installed | Landscape 4:3 | 1200×900 | Work gallery + detail | Unique |
| `work-oil-change.jpg` | Oil change on a crossover | Landscape 4:3 | 1200×900 | Work gallery + detail | Unique |
| `work-tires.jpg` | Mounting a new tire | Landscape 4:3 | 1200×900 | Work gallery + detail | Unique |
| `work-cooling-system.jpg` | Replacing a coolant hose | Landscape 4:3 | 1200×900 | Work gallery + detail | Unique |

26 images total, all unique (no slot in this demo currently reuses another slot's photo).

## 18. Minimum recommended photography pack

If you want to photograph in phases, these 15 cover every image visible on the homepage and demonstrate the before/after slider — the rest only show up on secondary gallery/detail views:

`hero-shop-bay.jpg` · all 8 `service-*.jpg` · `about-shop-team.jpg` · `work-brake-job-01.jpg` · `work-timing-belt.jpg` · `work-alternator-01.jpg` · `work-brake-job-before.jpg` · `work-brake-job-after.jpg`

The remaining 11 (gallery secondary shots and 6 non-featured single-photo jobs) can follow once the shop's available for a second shoot.

## 19. Remaining issues

None found. One design note, not a defect: `service-suspension.jpg`, `service-electrical.jpg`, and `service-tires.jpg` only appear on the full Services page, not the curated homepage grid — worth knowing if you want to reorder which 6 services get homepage priority later, but not something that needs fixing now.

---

Summit Auto Care is built, tested, and ready for your review at `/examples/automotive-services`. Not linked from the SHENOVA homepage — stopping here as instructed.
