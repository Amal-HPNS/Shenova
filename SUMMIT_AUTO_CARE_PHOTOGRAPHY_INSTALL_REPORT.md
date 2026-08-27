# Summit Auto Care — Final Photography Pack Install Report

**Status: Photography installed and QA'd. Summit Auto Care remains unlinked from the SHENOVA homepage, per instructions. Stopping here for your review.**

---

## 1–2. Supplied images and distinct photos identified

You supplied **one image**: a 1536×1024px contact sheet containing **30 individually captioned sub-photos** arranged in a 6-column × 5-row grid. I did not treat the caption filenames as authoritative — each cell was extracted, then inspected by visual content and matched against the photography specification's actual slot requirements. All 30 were distinct photographs (no duplicates in the source).

Extraction used empirical brightness-profile boundary detection rather than uniform division, since row/caption spacing was not perfectly uniform across the sheet — a naive uniform-grid crop bled caption text into the bottom of several cells. Row bands were re-derived from actual dark-gap scans and re-verified against a reconstructed overview grid before any cell was used.

## 3. How images were mapped to slots

Each of the 30 crops was inspected individually against the approved photography specification (26 defined slots) rather than assumed from its caption. Of the 30:

- **19 photos matched an existing, currently-used slot** and were processed and installed (one of the 19 was reused for a second slot, see below — 20 total files installed).
- **11 photos had no matching slot** in Summit's current, approved content architecture — they depict collision repair, dent repair, paint work, transmission service, exhaust work, standalone alignment, pre-purchase inspection, and detailing. None of these service categories exist in Summit's current `AutomotiveServiceDemoContent`. Per your instruction not to expand scope unilaterally, **these 11 were held back entirely** — no new services, common problems, or work-gallery entries were invented to use them.

## 4. Exact final filenames installed

All 20 files live in `public/demos/automotive-services/summit-auto-care/`:

| Filename | Slot | Dimensions |
|---|---|---|
| `hero-shop-bay.jpg` | Homepage hero | 2000×1382 |
| `service-diagnostics.jpg` | Diagnostics service tile | 1200×1292 |
| `service-brakes.jpg` | Brake Service tile | 1200×800 |
| `service-engine.jpg` | Engine Repair tile | 1200×685 |
| `service-ac-heating.jpg` | AC & Heating tile | 1200×800 |
| `service-oil-maintenance.jpg` | Oil & Maintenance tile | 1200×829 |
| `service-suspension.jpg` | Suspension & Steering tile | 1200×765 |
| `service-electrical.jpg` | Electrical Repair tile (Services page only) | 1200×738 |
| `service-tires.jpg` | Tire Service tile (Services page only) | 1200×738 |
| `about-shop-team.jpg` | About/Shop section | 1200×869 |
| `work-brake-job-01.jpg` | Brake job gallery image 1 (reused for after-shot below) | 1200×765 |
| `work-brake-job-before.jpg` | Brake job before/after — before | 1200×738 |
| `work-brake-job-after.jpg` | Brake job before/after — after | 1200×765 |
| `work-diagnostics.jpg` | Diagnostics job gallery | 1200×542 |
| `work-timing-belt.jpg` | Timing belt job gallery | 1200×750 |
| `work-ac-repair.jpg` | AC repair job gallery | 1200×723 |
| `work-alternator-01.jpg` | Alternator job gallery | 1200×723 |
| `work-struts.jpg` | Strut job gallery | 1200×723 |
| `work-tires.jpg` | Tire job gallery | 1200×750 |
| `work-cooling-system.jpg` | Cooling system job gallery | 1200×723 |

## 5. Raw inspection: pass/fail breakdown

**19 of 30 supplied photos passed inspection and are in use.** Of those 19, **3 required a defect crop** before they were usable (see item 7). No image was discarded for a genuine visual defect (malformed anatomy, distorted vehicles, duplicated parts, broken tools, watermarks, unreadable baked-in text) — the raw photography quality itself was clean; the only defects found were three cases of visible manufacturer badging, all fixed by cropping.

**11 of 30 were held back**, not for quality reasons but because they depict service categories outside Summit's current scope (see item 3).

## 6. Contact-sheet artifacts removed

Yes. All 30 crops were extracted using the empirical boundary-detection method described above, and every installed file was independently re-verified to contain zero caption text, zero black gutter, and zero grid border before being written into `public/`.

## 7. Cropping required

Yes, for **3 of the 19 used photos**, all to remove a visible manufacturer/dealership badge that would otherwise have violated the "no manufacturer or dealership branding" rule in the photography direction:

- **`service-engine.jpg`** — a Mercedes-Benz grille badge was visible; cropped to remove the bottom ~14% of the frame containing it. The engine bay and working hand remain the clear subject.
- **`service-diagnostics.jpg`** — an Infiniti-style badge was visible on the steering-wheel hub; cropped to remove the right ~38% of the frame. The diagnostic tablet stays the clear subject.
- **`work-diagnostics.jpg`** — an Acura chevron badge was visible on the grille; cropped to remove the bottom ~26% of the frame. The technician and tablet remain well-composed.

In each case I cropped the defect out rather than holding the whole photo back, since `EditorialImage` renders with `object-fit: cover` at a fixed aspect ratio — the source file didn't need to already be exactly 4:3, it just needed the badge physically gone and the subject still reasonably centered. All three were re-inspected zoomed-in after cropping to confirm the badge was fully excluded.

## 8. objectPosition changes

None were needed. Because the three branding defects were removed at the source-file level (cropped before processing), no `objectPosition` override was required anywhere — every image renders correctly using the existing default framing.

## 9. Before/after pair convincingness

- **Brake job (`front-brake-pad-rotor-replacement`)** — installed. The before and after shots show the same wheel position, same rotor/caliper framing, and same lift environment, with the worn/scored rotor and pad clearly replaced by new components in the after shot. The pairing reads convincingly on the slider. One honest caveat: the background/lighting between the two shots isn't pixel-identical (very minor differences in shadow angle), but the vehicle, component, and framing are consistent enough that the comparison doesn't look fabricated.
- **Alternator job (`battery-alternator-replacement`)** — **not installed.** Only a single installation shot was supplied for this job, no distinct before/after pair. Per your explicit instruction not to force an unconvincing or nonexistent comparison, the before/after slider on this job's detail page stays entirely on generated placeholder art (both sides) rather than faking a pair from unrelated photos. Verified via screenshot — the slider still renders and functions correctly, just without real photography yet.

## 10. Photography continuity across the site

The 19 installed photos read as one consistent shop: same dark-navy/concrete bay environment, same black nitrile gloves, same tool/lift style, and a comparable clean-but-working (not spotless-showroom, not filthy) treatment throughout. Vehicle mix is ordinary daily-driver stock (sedans, an SUV, a hatchback, a pickup) with no supercars or race-shop cues, consistent with the approved direction. Nothing in the installed set reads as obviously contradictory — I would not describe it as perfect continuity (this was assembled from a single generated contact sheet, not one real shoot), but it holds together for a demo site.

## 11. Placeholders remaining

Six image slots are still on generated placeholder art (intentionally — no matching photo was supplied for these):

- `work-brake-job-02.jpg` and `work-brake-job-03.jpg` — brake job's 2nd and 3rd gallery angles (only 1 gallery angle was supplied)
- `work-alternator-02.jpg` — alternator job's 2nd gallery angle
- `work-alternator-before.jpg` / `work-alternator-after.jpg` — alternator job's before/after pair (no pair was supplied)
- `work-oil-change.jpg` — the full-synthetic-oil-service job has no photo at all; nothing in the supplied set matched it

Each of these is annotated with an explanatory code comment in the content files so a future photography drop can see at a glance what's still needed.

## 12. Files added

20 JPEGs in `public/demos/automotive-services/summit-auto-care/` (listed in full in item 4). No other files were added.

## 13. Code/content files modified

Exactly two, both content-only:

- `src/content/demos/summit-auto-care.ts` — added `src` to the hero image, all 8 service tile images, and the about/shop image (10 `src` values total). Also updated the about image's `alt` text to describe what the supplied photo actually shows (a wide shop-floor shot), since no photo matching the original "technicians reviewing a report" depiction was supplied — this substitution is called out with an inline comment in the file.
- `src/content/demos/summit-auto-care-work.ts` — added `src` to 6 of 9 jobs' gallery/before-after images (14 `src` values total). No component code (`.tsx` files) was touched anywhere, and no new `WorkExample` or `AutomotiveService` entries were added.

## 14. Image URL checks

All 20 installed files return **200** at their direct `/demos/automotive-services/summit-auto-care/*.jpg` paths, and the automated broken-image sweep (Playwright, checking `naturalWidth`/`naturalHeight` after a full scroll-through of every route) found **zero broken images** across all 12 Summit routes × all 3 breakpoints (desktop/tablet/mobile).

## 15. Lint result

`npm run lint` — **clean, zero errors or warnings.**

## 16. TypeScript result

`npx tsc --noEmit` — **clean, zero errors.**

## 17. Build result

`npm run build` — **succeeded.** All 64 routes generated correctly, including all 9 statically-generated Summit work-detail pages.

## 18. Desktop/tablet/mobile QA result

Full visual QA pass across desktop (1440×900), tablet (834×1194), and mobile (390×844):

- Zero broken images at any breakpoint on any of the 12 Summit routes.
- Zero browser console errors and zero page errors across the full sweep.
- Hero photography composes cleanly behind the headline text on both desktop and mobile — no awkward subject placement behind the type.
- Service tile photography crops sensibly at all three breakpoints; no heads, hands, or vehicles cut awkwardly.
- The three defect-cropped images (engine, diagnostics, work-diagnostics) render with no visible cropping artifacts or badge remnants at actual size.
- Mobile hero and service grids reflow correctly; the sticky mobile action bar (Call / Directions / Request Service) renders and doesn't overlap content.

12 screenshots were captured for your review (see attached): homepage desktop, homepage mobile, hero (desktop), services section, common problems, recent-work gallery, before/after comparison, about/shop, Services page, Work page, Request Service (desktop), Request Service (mobile).

## 19. Functional regression result

11/11 functional checks passed:

- Navigation links (Services, Our Work, How It Works, About, FAQ) all resolve correctly.
- Call CTA carries a correct `tel:` href.
- Request Service CTA correctly anchors to the request-service section.
- Services page navigates correctly from the nav link.
- Work page renders all 9 job cards; category filter pills correctly narrow the results.
- Before/after slider (brake job) responds correctly to drag/input.
- Work gallery next/prev button correctly advances the displayed image.
- Request-service form renders, is fillable, and submit does not navigate away (client-side demo-confirmation behavior intact).
- Mobile sticky action bar is present and functional.
- The SHENOVA demo badge's "Build a site like this →" link to `/start` is present and correct.

**Other-demo regression**: `/`, `/start`, `/examples/restaurant`, `/examples/automotive`, `/examples/automotive/inventory`, `/examples/contractors`, `/examples/contractors/services`, `/examples/real-estate`, `/examples/real-estate/properties`, `/examples/barbers-salons`, `/examples/barbers-salons/services`, and `/examples/barbers-salons/book` all still return 200 — nothing outside Summit Auto Care was touched. Confirmed via direct grep that the SHENOVA homepage still contains zero references to `automotive-services` — Summit remains unlinked.

## 20. Remaining issues worth knowing about

One honest quality caveat, as requested: the contact-sheet source cells were quite small (roughly 240–252×144–176px each). To reach production targets (1200px wide for content images, 2000px wide for the hero) each was upscaled 5–10× using Lanczos resampling plus unsharp-masking. This produces a usable, coherent result at normal viewing sizes, but it is visibly softer than genuine high-resolution photography would be — most noticeable on the diagnostic-tablet screen detail at tablet/desktop width and on any fine texture under close inspection. It's not a defect I'd call disqualifying for a demo site, but it's not full photographic quality either, and I want that stated plainly rather than glossed over. If real photography (even modest smartphone photos at native resolution) becomes available for any of these slots, swapping them in would visibly sharpen the site.

Everything else — continuity, cropping, functional behavior, before/after pairing — held up as described above with no other open issues.

---

### Summary

- 30 photos supplied → 19 used (3 required a badge-removal crop), 11 held back as out-of-scope for current architecture, 6 slots still on placeholder art (no matching photo supplied).
- 20 files added, 2 content files edited, 0 component files touched.
- Lint, TypeScript, and build all pass clean. Zero broken images, zero console errors, zero page errors across every route and breakpoint.
- 11/11 functional regression checks pass; all other SHENOVA demos and routes unaffected.
- Summit Auto Care remains unlinked from the SHENOVA homepage, exactly as instructed.

Stopping here for your review, per instructions.
