# Apex Auto (`/examples/automotive`) — Build Report

Direction A is fully built: a homepage, a filterable inventory page, and a
complete vehicle detail page architecture covering all 12 fictional
vehicles. Lint, `tsc --noEmit`, and `npm run build` are all clean; a full
Playwright pass (29 checks) covering navigation, filtering, both demo
interactions, and desktop/mobile layout all pass. **Every vehicle, hero,
and dealership image on the site is still generated placeholder art, not
real photography** — see the asset list at the end of this report for
exactly what to send over next, same as the Ember Kitchen workflow.

## What's live

- **Homepage** — `/examples/automotive`: nav, hero with embedded quick
  search, featured vehicles, Why Apex Auto, Financing (pre-approval +
  payment estimator), Trade-In, About, Visit, footer.
- **Inventory** — `/examples/automotive/inventory`: all 12 vehicles,
  filterable by make/body style/price/year/mileage, desktop filter bar +
  mobile filter sheet, result count, clear filters, empty state.
- **Vehicle detail** — `/examples/automotive/inventory/[slug]`: statically
  generated for all 12 vehicles via `generateStaticParams`. Gallery,
  specs, features, description, financing/phone CTAs, and an inquiry
  form — example: `/examples/automotive/inventory/2022-bmw-330i`.

Apex Auto is **not** linked from the SHENOVA homepage yet, and Contractors
was not started — both per your explicit instruction. Ember Kitchen and
the main SHENOVA homepage are untouched and verified still working.

## Files created this phase

Content/type architecture:
- `src/content/demos/shared-demo-types.ts` — `EditorialVariant`/`ImageRef`, shared across restaurant and automotive
- `src/content/demos/dealership-demo-types.ts` — `DealershipDemoContent`, `Vehicle`, and supporting types
- `src/content/demos/apex-auto.ts` — all Apex Auto brand copy
- `src/content/demos/apex-auto-inventory.ts` — the 12 fictional vehicles

Components (`src/components/demos/automotive/`):
`automotive-nav.tsx`, `automotive-hero.tsx`, `quick-inventory-search.tsx`,
`featured-vehicles.tsx`, `vehicle-card.tsx`, `why-apex.tsx`,
`financing-section.tsx`, `trade-in-section.tsx`, `about-section.tsx`,
`visit-section.tsx`, `automotive-footer.tsx`, `mobile-action-bar.tsx`,
`inventory-filters.tsx`, `inventory-browser.tsx`, `vehicle-gallery.tsx`,
`vehicle-inquiry-card.tsx`

Routes (`src/app/examples/automotive/`):
`layout.tsx`, `page.tsx`, `apex-auto-fonts.css`, `inventory/page.tsx`,
`inventory/[slug]/page.tsx`

## Files modified this phase (shared, not automotive-specific)

- `src/content/demos/restaurant-demo-types.ts` — now imports/re-exports `EditorialVariant`/`ImageRef` from `shared-demo-types.ts` instead of defining them, so both demos share one image-type system
- `src/components/demos/shared/editorial-image.tsx` — added three cool/metallic palettes (`carbon`, `steel`, `crimson`) for automotive placeholder art, on top of the six warm restaurant ones
- `src/components/demos/shared/shenova-demo-badge.tsx` — added an optional `mobileBottomClassName` prop (default unchanged) so Apex Auto's mobile action bar and the SHENOVA badge don't overlap on small screens

Nothing under Ember Kitchen, `/start`, or the main SHENOVA homepage was touched.

## Reusable architecture

Same pattern as the restaurant demo, extended for reuse:

- `DealershipDemoContent` (brand, nav, hero, quick search, financing copy,
  trade-in copy, about, visit, footer, demo badge) is the single source
  every automotive component reads from — nothing dealership-specific is
  hardcoded in JSX.
- **Inventory is a separate typed array** (`Vehicle[]`), not nested in the
  content object, since a real client's inventory changes independently
  of brand copy and on its own schedule.
- A future dealership client means writing a new `DealershipDemoContent`
  implementation + a new `Vehicle[]` array and pointing a new route at
  them — no component changes required.
- The vehicle detail page is one route architecture
  (`inventory/[slug]/page.tsx` + `generateStaticParams`) serving all 12
  vehicles today and any future ones automatically.

This stays a typed content object, not a CMS or page-builder — consistent
with how the restaurant demo was scoped.

## Honesty checks (verified, not just written)

- Financing pre-approval and trade-in valuation both flip to a
  `role="status"` panel stating plainly that nothing was actually
  submitted — verified by actually submitting each form in the test pass.
- The vehicle inquiry form (new on the detail page) uses the same
  pattern: submitting shows "This is a demo — no message is actually
  sent to Apex Auto," never a fake success implying a real inquiry.
- No fabricated Carfax history, accident history, warranty, or
  certification claims anywhere in the 12 vehicle records.
- No invented Google ratings, sales counts, awards, or years-in-business
  figures in Why Apex Auto or About.

## Testing performed

`npm run lint`, `npx tsc --noEmit`, and `npm run build` all pass clean.
A scripted Playwright pass covered: image-load integrity on every page
(desktop + mobile), the financing and trade-in demo flows end-to-end,
featured-vehicle-card → detail-page navigation, the homepage quick
search handing off real query params to the inventory page, inventory
filtering (a body-style filter actually changing the result set from 12
to 2), clear-filters restoring all 12, an empty-state for a genuinely
zero-match filter combination, the vehicle gallery's thumbnail
navigation, the inquiry form's honest confirmation, the mobile filter
sheet opening and Escape-closing it, the SHENOVA badge's link to
`/start`, and confirmation that Ember Kitchen and the SHENOVA homepage
are unaffected and that Apex Auto has no link from the homepage yet.
29 of 29 checks passed.

One thing worth flagging so it's not mistaken for a bug: a couple of the
attached **full-page** screenshots (inventory desktop, vehicle-detail
mobile) show a second, misplaced copy of the nav bar partway down the
image. That's a known Chromium/Playwright artifact when stitching a
full-page screenshot of a page taller than the viewport with a
`position: fixed` header — I confirmed there's exactly one `<header>` in
the DOM, and plain viewport screenshots (no stitching) at every scroll
position render correctly with no duplication. Not a real defect.

I also caught and fixed a real issue during this pass: the inventory and
vehicle-detail pages initially had no top padding to clear the fixed
nav, so content (in particular the "Back to Inventory" link) rendered
underneath/behind it. Both pages now have top padding tuned to the nav's
height, verified by an actual click test on that link.

## Photography needed (same workflow as Ember Kitchen)

Everything below is currently generated placeholder art via the shared
`EditorialImage` fallback system (dark gradient + soft shapes, no real
photograph). The moment you send over real photos, dropping them into
`public/demos/automotive/apex-auto/` and setting each image's `src` in
`apex-auto.ts` / `apex-auto-inventory.ts` is the entire swap — no
component changes needed.

**Hero**
- `hero-showroom.jpg` — landscape, ~2400×1600 (3:2). The dealership
  showroom floor or lot at dusk/night, moody low-key lighting, a hint of
  vehicles in silhouette. This is the full-bleed background behind the
  headline — needs a clear darker region on the left/lower-left for text
  contrast (an overlay gradient is already applied, but a photo that
  isn't already blown-out on that side will look best).

**About**
- `about-showroom.jpg` — landscape or square-ish, ~1600×1600. A calmer
  daytime or dusk shot of the showroom or lot — this sits beside the
  About paragraphs, so a wider establishing shot works better than a
  close-up.

**Per-vehicle (each vehicle in `apex-auto-inventory.ts` has an
`images: ImageRef[]` array — first image is the card thumbnail, all
images populate the detail-page gallery)**

- **2022 BMW 330i** (`2022-bmw-330i`) — the showcase vehicle, 5 images:
  1. `vehicle-bmw-330i-01-front.jpg` — front three-quarter, landscape 4:3
  2. `vehicle-bmw-330i-02-side.jpg` — side profile, landscape 4:3
  3. `vehicle-bmw-330i-03-interior.jpg` — dashboard/interior, landscape 4:3
  4. `vehicle-bmw-330i-04-rear.jpg` — rear three-quarter, landscape 4:3
  5. `vehicle-bmw-330i-05-detail.jpg` — wheel/trim detail, landscape 4:3

- **The other 11 vehicles** (2 images each — front three-quarter +
  side profile is the recommended pair, landscape 4:3, ~1600×1200):
  `2021-mercedes-benz-c300`, `2023-audi-q5`, `2020-ford-f150-xlt`,
  `2022-toyota-camry-xse`, `2021-chevrolet-tahoe-lt`,
  `2023-honda-accord-sport`, `2019-porsche-macan`,
  `2022-tesla-model-3`, `2021-jeep-wrangler-unlimited-sahara`,
  `2020-audi-a4`, `2022-gmc-sierra-1500` — filename pattern
  `vehicle-{slug}-01.jpg` / `vehicle-{slug}-02.jpg`.

**Visual style for all vehicle photography**: clean, well-lit studio or
showroom-floor shots (not outdoor lifestyle/action shots) — consistent
with an independent dealership's actual inventory photos, not a
manufacturer's marketing catalog. Neutral or dark backgrounds read best
against the site's near-black palette. As with Ember Kitchen: no other
dealership's branding/plates/logos visible, no watermarks, and nothing
scraped from a real dealer's listing.

## Next steps

This is ready for your visual review. Once you've had a look — and
whenever real photography is ready to send over — I can wire it in the
same way as the Ember Kitchen photo pass. Contractors and linking Apex
Auto from the SHENOVA homepage are both still on hold until you give the
go-ahead.
