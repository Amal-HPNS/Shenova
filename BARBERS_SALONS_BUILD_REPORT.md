# Rowan Studio — Barbers & Salons Demo Build Report

**Route:** `/examples/barbers-salons` (+ `/examples/barbers-salons/services`, `/examples/barbers-salons/book`)
**Direction built:** Direction A — Rowan Studio (approved 2026-08-27)
**Status:** Complete. Not linked from the SHENOVA homepage. E-commerce not started.

---

## 1. What was built

A full, reusable Barbers & Salons demo — warm ivory base, deep wine accent, restrained brass detail, Newsreader serif headlines over SHENOVA's shared Plus Jakarta Sans body, booking-first UX.

**Homepage (10 sections, in order):** Nav → Hero → Services & Pricing → Booking band → Team → Gallery → Why Rowan (experience) → Visit → Final CTA → Footer. Mobile adds a fixed Call + Book Now action bar.

**Services page** (`/services`) — the full 13-service menu, grouped by category, every row linking into booking with that service preselected. Built because a bookable full menu is what a real visitor would expect to find, not for page-count's sake.

**Booking flow** (`/book`) — an honest 5-step demo: Service → Stylist → Date & Time → Your Info → Review, then a confirmation state. Arrives with a service preselected from a service row, or a stylist preselected from a team card's "Book with [Name]" link, via `?service=slug` / `?stylist=slug` query params read server-side.

## 2. Files created

**Content/data (Task #35, from the prior turn — listed for completeness):**
- `src/content/demos/barbers-salons-demo-types.ts`
- `src/content/demos/rowan-studio.ts`
- `src/content/demos/rowan-studio-services.ts` (13 services)
- `src/content/demos/rowan-studio-team.ts` (4 stylists)
- `src/content/demos/rowan-studio-gallery.ts` (12 images)

**Shared system extensions (Task #34, from the prior turn):**
- `src/content/demos/shared-demo-types.ts` — added `ivory`/`wine`/`brass`/`umber` to `EditorialVariant`
- `src/components/demos/shared/editorial-image.tsx` — added the 4 matching `PALETTES` recipes
- `package.json` / `package-lock.json` — added `@fontsource-variable/newsreader`

**Homepage components (new, this turn):**
- `src/components/demos/barbers-salons/rowan-nav.tsx`
- `src/components/demos/barbers-salons/rowan-hero.tsx`
- `src/components/demos/barbers-salons/service-row.tsx`
- `src/components/demos/barbers-salons/services-section.tsx`
- `src/components/demos/barbers-salons/booking-band-section.tsx`
- `src/components/demos/barbers-salons/team-section.tsx`
- `src/components/demos/barbers-salons/gallery-section.tsx`
- `src/components/demos/barbers-salons/experience-section.tsx`
- `src/components/demos/barbers-salons/visit-section.tsx`
- `src/components/demos/barbers-salons/final-cta-section.tsx`
- `src/components/demos/barbers-salons/rowan-footer.tsx`
- `src/components/demos/barbers-salons/mobile-action-bar.tsx`

**Booking flow (new, this turn):**
- `src/components/demos/barbers-salons/booking-flow.tsx` — the 5-step wizard + confirmation

**Routes (new, this turn):**
- `src/app/examples/barbers-salons/layout.tsx`
- `src/app/examples/barbers-salons/page.tsx`
- `src/app/examples/barbers-salons/rowan-fonts.css`
- `src/app/examples/barbers-salons/services/page.tsx`
- `src/app/examples/barbers-salons/book/page.tsx`

**Nothing else was modified.** The SHENOVA homepage, `/start`, and the Ember Kitchen, Apex Auto, Stone Ridge, and Harlow Realty demos were not touched — confirmed both by file-modification-time diffing (only the files listed above and in the prior turn's Task #34/#35 show as touched) and by re-checking every one of their routes returns 200 after this build (see §5).

## 3. Design decisions worth flagging

- **Palette locked in this session:** page background `#FAF7F1`, section-alt `#F0E8DA`, border `#E4D9C8`, ink `#241B16`, muted ink `#6B5D4F`, wine `#6B2737` (hover `#551E2B`), brass `#8B6F47` (hover `#6E5638`), dark wine section `#2A0F17` (final CTA, mirroring the dark contact/CTA band used in the other demos).
- **Typography:** Newsreader Variable on every heading (`font-['Newsreader_Variable']`, applied per-element — this project has no `font-serif` theme alias, so every demo sets its display face explicitly, same as Ember Kitchen's Fraunces and Apex Auto's Oswald), SHENOVA's shared Plus Jakarta Sans on body copy via the existing `font-sans` — Rowan follows the majority pattern (display-on-headings, shared-sans-on-body), not Harlow's single-family exception.
- **Services & Pricing** is a scannable list (name + description left, price + duration right), not a card grid — chosen specifically for the "extremely easy to scan on mobile" requirement; a card grid would force pricing into a second line on narrow screens. The homepage shows 2 services per category (8 of 13) with a "+N more" link into the full menu; the services page shows all 13.
- **Team → booking handoff:** each team card's "Book with [Name]" link carries `?stylist=slug`; the booking flow's stylist step also filters to stylists whose `specialties` match the already-chosen service's category (falling back to showing everyone if the service has no matching specialist), so the two features compose rather than conflict.
- **Booking date/time** is generated client-side from `visit.hours` (skips any day marked "Closed", buckets each open day's hours into ~5-6 sampled time slots) — entirely computed from the same content object that drives the Visit section, so a future client's real hours automatically produce a consistent, correct set of demo slots with no separate data to maintain.
- **Gallery** uses a repeating span pattern (tall/wide/standard cells, `grid-auto-flow: dense`) instead of a uniform grid, per the "intentional editorial composition, not identical rectangles" requirement.
- **Honesty:** no ratings, review counts, awards, years-in-business, certifications, follower counts, or "#1"/"best" claims anywhere in the copy. The booking confirmation heading reads "Appointment request received (demo)" and the body explicitly says nothing was scheduled and names Square Appointments, Fresha, Booksy, Vagaro, Calendly, and Rowan's own calendar as what a real integration could connect to — never implying any of those are actually wired up.
- **Focus states:** the services-page/service-row's whole-row links and the booking wizard's selectable cards use explicit `focus-visible:ring-2` treatments (matching Harlow's `PropertyCard`/`NeighborhoodsSection` precedent for whole-card links). Simple inline text links (nav, footer, "Book with [Name]") rely on the browser's default focus outline, which is the same choice Harlow's own nav and footer make for their equivalent links — verified via keyboard-Tab navigation, not just inspection.

## 4. Photography — still placeholder art

Every image slot on this demo currently renders `EditorialImage`'s generated placeholder art (no `src` set on any `ImageRef`), exactly like Ember Kitchen, Apex Auto, and Stone Ridge did before their photo packs arrived. The homepage, services page, and booking flow are all fully functional with this placeholder art — nothing is blocked on photography. When a photo pack is ready, install with the same one-line-per-image pattern used for Harlow Realty (`git`-tracked filename → `image.src` in the corresponding content file).

### Exact photography asset list

18 image slots total, all currently generated placeholder art.

| # | Suggested filename | Depicts | Orientation / aspect | Ideal min. dimensions | Where it appears | Unique or reusable |
|---|---|---|---|---|---|---|
| 1 | `hero-studio-interior.jpg` | Studio interior — a barber chair, warm natural light, welcoming but professional | Landscape, wide (~16:9, full-bleed banner) | 2400×1350px | Homepage hero, full-bleed background | Unique |
| 2 | `team-rowan-ellis.jpg` | Portrait of Rowan Ellis (Founder & Barber) | Portrait, 4:5 | 1200×1500px | Team section card | Unique |
| 3 | `team-jade-whitfield.jpg` | Portrait of Jade Whitfield (Colorist) | Portrait, 4:5 | 1200×1500px | Team section card | Unique |
| 4 | `team-theo-marsh.jpg` | Portrait of Theo Marsh (Barber) | Portrait, 4:5 | 1200×1500px | Team section card | Unique |
| 5 | `team-simone-okafor.jpg` | Portrait of Simone Okafor (Lash & Brow Specialist) | Portrait, 4:5 | 1200×1500px | Team section card | Unique |
| 6 | `gallery-style-skin-fade.jpg` | Clean skin fade with a sharp lineup (finished result) | Portrait/tall (fills a 2-row gallery cell, ~3:4) | 1200×1600px | Gallery, "Styles" | Unique |
| 7 | `gallery-style-balayage.jpg` | Soft, blended balayage result | Standard, ~4:3 | 1200×900px | Gallery, "Styles" | Unique |
| 8 | `gallery-style-textured-crop.jpg` | Textured crop styled with a matte finish | Standard, ~4:3 | 1200×900px | Gallery, "Styles" | Unique |
| 9 | `gallery-style-blowout-waves.jpg` | Finished blowout with loose waves | Landscape/wide (fills a 2-column gallery cell, ~16:9) | 1600×900px | Gallery, "Styles" | Unique |
| 10 | `gallery-studio-chairs.jpg` | Studio interior — barber chairs, warm light | Standard, ~4:3 | 1200×900px | Gallery, "Studio" | Can reuse hero framing from a different angle, but a distinct shot is preferred |
| 11 | `gallery-studio-styling-station.jpg` | Styling station — mirror, tools laid out | Portrait/tall (2-row cell, ~3:4) | 1200×1600px | Gallery, "Studio" | Unique |
| 12 | `gallery-studio-waiting-area.jpg` | Waiting area — soft seating, plants | Standard, ~4:3 | 1200×900px | Gallery, "Studio" | Unique |
| 13 | `gallery-studio-wide-floor.jpg` | Wide shot of the studio floor, mid-afternoon | Landscape/wide (2-column cell, ~16:9) | 1600×900px | Gallery, "Studio" | Unique |
| 14 | `gallery-detail-shears-comb.jpg` | Close-up of shears and a comb on a station | Standard, ~4:3 | 1200×900px | Gallery, "Detail Work" | Unique |
| 15 | `gallery-detail-hands-fade.jpg` | Hands mid-cut, shaping the top of a fade | Portrait/tall (2-row cell, ~3:4) | 1200×1600px | Gallery, "Detail Work" | Unique |
| 16 | `gallery-detail-color-painting.jpg` | Color being painted on in fine sections | Standard, ~4:3 | 1200×900px | Gallery, "Detail Work" | Unique |
| 17 | `gallery-detail-razor-lineup.jpg` | Straight razor detail during a beard lineup | Standard, ~4:3 | 1200×900px | Gallery, "Detail Work" | Unique |
| 18 | `visit-storefront-exterior.jpg` | Studio storefront / exterior on Wrenfield Avenue | Portrait, 4:5 | 1200×1500px | Visit section, right column | Unique |

**Consistency notes for a future shoot** (same spirit as the Harlow Realty pack guidance):
- Keep white balance and color grade consistent across the set — warm, not cool — so real photos sit naturally against the ivory/wine/brass palette instead of reading as a mismatched insert.
- No visible text, price boards, appointment books, phone screens, or signage with numbers on it in any shot (mirrors the "no baked-in text/labels" rule that caught the Harlow pack defect).
- Team portraits: consistent framing/backdrop across all 4 so the team grid reads as one shoot, not four different sessions.
- Gallery "Styles" shots should show finished results only — no in-progress client faces if avoidable, to keep the set reusable across a future real client's own before/after content.

## 5. Validation

- `npm run lint` — clean, zero warnings.
- `npx tsc --noEmit` — clean (run standalone after `npm run build`, per this project's known `.next/types` regeneration requirement).
- `npm run build` — clean production build; `/examples/barbers-salons`, `/examples/barbers-salons/services`, and `/examples/barbers-salons/book` all compiled and generated correctly.
- Route status checks (production server): `/examples/barbers-salons` → 200, `/examples/barbers-salons/services` → 200, `/examples/barbers-salons/book` → 200.
- Frozen-route regression check: `/`, `/examples/restaurant`, `/examples/automotive`, `/examples/automotive/inventory`, `/examples/contractors`, `/examples/contractors/services`, `/examples/real-estate`, `/examples/real-estate/properties`, `/start` — all still 200.
- Functional QA (Playwright, headless Chromium):
  - Full booking flow walkthrough (desktop): service → stylist → date → time → contact → review → submit → confirmation, all 8 available dates and ~5 time slots per day generated correctly from `visit.hours`.
  - Full booking flow walkthrough (mobile, 390px).
  - Stylist preselection from a team card's "Book with Jade" link — confirmed the correct card renders pre-selected on the Stylist step, filtered to Jade's specialty category.
  - Service preselection from the `/services` page — confirmed the correct service renders pre-selected on the Service step.
  - Mobile nav open/close.
  - `/start` link on the SHENOVA demo badge resolves to `/start` (desktop and mobile badge variants both present).
  - Gallery, team, visit, and final-CTA sections all render correctly at desktop and mobile widths.
  - Confirmed via keyboard Tab navigation that every interactive element receives a visible focus indicator (explicit focus rings on card-style links, browser-default outline on simple text links — matching Harlow's own precedent).
- File-modification check confirms only the files listed in §2 (plus the prior turn's Task #34/#35 files) were touched — no other demo or the homepage was modified.

## 6. Not done (by instruction)

- Barbers & Salons is **not** linked from the SHENOVA homepage yet.
- E-commerce has **not** been started.

Stopping here for review, per instructions.
