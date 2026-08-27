# Rowan Studio — Photography Installation Report

**Date:** 2026-08-27
**Source file:** `rowanstudiophotopackv2.zip` (uploaded as `12d38cf0-rowanstudiophotopackv2.zip`)
**Status:** Partial install — 6 of 18 images installed. Barbers & Salons remains unlinked from the SHENOVA homepage, unpublished, pending your review.

---

## 1. Did the ZIP contain exactly the 18 required files?

**Yes.** `unzip -l` confirmed exactly 18 JPG files, matching the required filenames exactly, ranging 166,901–528,979 bytes (4,261,001 bytes total). No extras, no missing files, no naming drift.

## 2. Did all 18 pass raw inspection?

**No — 11 of 18 (61%) failed.** Every image was inspected as raw pixel data (corner crops, zoomed crops, and edge-strip slivers via PIL), not judged by filename or a quick preview. This is a significantly higher defect rate than the earlier Harlow Realty pack (3 of 25 — 12%), and the defect pattern is different: this pack has **baked-in white numbered reference badges** in the corners (leftover contact-sheet numbering) and/or **thin contact-sheet border lines** along image edges, rather than baked-in text.

### Held back — defective (11 files)

| Filename | Defect |
|---|---|
| `team-rowan-ellis.jpg` | Numbered badge baked into top-left corner |
| `team-jade-whitfield.jpg` | Numbered badge baked into top-left corner |
| `team-theo-marsh.jpg` | Numbered badge baked into top-left corner |
| `gallery-style-skin-fade.jpg` | Numbered badge baked into top-left corner |
| `gallery-style-balayage.jpg` | Numbered badge baked into top-left corner |
| `gallery-style-textured-crop.jpg` | Numbered badge baked into top-left corner |
| `gallery-studio-waiting-area.jpg` | Numbered badge baked into top-left corner |
| `gallery-studio-wide-floor.jpg` | Contact-sheet border line along one edge |
| `gallery-detail-shears-comb.jpg` | Numbered badge baked into top-left corner |
| `gallery-detail-color-painting.jpg` | Numbered badge baked into top-left corner |
| `gallery-detail-razor-lineup.jpg` | Contact-sheet border line along one edge |

None of these were cropped around to hide the defect — they were left on placeholder art, per your instruction not to hide a mismatch with cropping.

### Passed raw inspection, but held back anyway (1 file)

| Filename | Reason held back |
|---|---|
| `team-simone-okafor.jpg` | Individually clean — no badge, no border, no artifacts. Held back anyway for **continuity**, explained below. |

### Passed raw inspection and installed (6 files)

`hero-studio-interior.jpg`, `visit-storefront-exterior.jpg`, `gallery-style-blowout-waves.jpg`, `gallery-studio-chairs.jpg`, `gallery-studio-styling-station.jpg`, `gallery-detail-hands-fade.jpg` — all clean on close inspection: no filename text, no numbered badges, no captions, no watermarks, no contact-sheet borders, no malformed hands/faces, no obvious AI artifacts.

## 3. The team-photo judgment call

Your continuity spec asked for all four team portraits to read as "four separate real people photographed during the same team shoot." Three of the four (Rowan, Jade, Theo) have the numbered-badge defect and can't be used. `team-simone-okafor.jpg` is individually clean, but installing it alone would put one real photograph next to three generated placeholder squares in the same small, uniform 4-up grid — which reads as visibly broken/inconsistent in a way the gallery's real+placeholder mix doesn't (that mix is already an accepted pattern from the minimum-pack recommendation you approved). So all four team slots are still on placeholder art. The Team section screenshot (attached) shows this — uniform placeholder across all four, no partial-real-photo inconsistency.

One secondary continuity note for whenever a corrected set arrives: even setting the defect aside, `team-rowan-ellis.jpg` appeared to be a noticeably wider composition than the other three (visible tattoos, a leather apron in frame) versus the tighter, plainer crops on Jade/Theo/Simone — worth a look when you get the replacement, since the continuity spec asked for consistent crop/framing across the set.

## 4. Where the images were installed

New directory: `public/demos/barbers-salons/rowan-studio/` — contains only the 6 clean, installed files. The 12 held-back files (11 defective + `team-simone-okafor.jpg`) were **not** copied here.

## 5. Exactly which files changed

- `src/content/demos/rowan-studio.ts` — `hero.image.src` set to the hero photo.
- `src/content/demos/rowan-studio-gallery.ts` — 4 of 12 gallery entries got a `src` (blowout-waves, studio-chairs, styling-station, detail-hands-fade). The other 8 are unchanged, still placeholder.
- `src/components/demos/barbers-salons/visit-section.tsx` — the inline `EditorialImage` call got the storefront photo's `src` (this component doesn't pull from `rowan-studio.ts`; its image is hardcoded in the component).

No other files were touched. No layout, color, typography, spacing, routing, pricing, service, team-data, or booking-flow changes were made anywhere.

## 6. Alt text

Changed on all 4 wired entries, to describe what's actually in the photo rather than the generic placeholder description:
- Hero: "Warm, modern barbershop interior with black leather barber chairs, brass fixtures, and natural light through tall street-facing windows"
- `gallery-studio-chairs.jpg`: "Studio interior with barber chairs and warm light"
- `gallery-studio-styling-station.jpg`: "Styling station with a round mirror and product bottles laid out"
- `visit-storefront-exterior.jpg`: "Storefront exterior with black-framed windows and warm interior lighting visible through the glass"

`gallery-style-blowout-waves.jpg` and `gallery-detail-hands-fade.jpg` kept their existing alt text — it already matched the photo.

## 7. Crop/objectPosition adjustments

None were necessary. All 6 installed images dropped into their existing `aspect` containers cleanly at the dimensions supplied (2400×1350 hero, 1600×900 and 1200×1600/1200×900 gallery images, 1200×1500 storefront) — no `objectPosition` overrides were needed.

## 8. Does studio continuity look convincing?

**For the installed images: yes.** Hero interior, studio chairs, and styling station all share the same warm ivory/cream palette, black leather chairs, brass fixtures, and natural light — they read as the same physical space. The storefront exterior plausibly matches: dark (near-black) trim, warm interior lighting glowing through the glass, brass door hardware, a plant in the window — consistent with the interior shots, and it was intentionally cropped to avoid baked-in signage per your note (that absence isn't being treated as a defect).

**Can't be fully judged yet** — `gallery-studio-waiting-area.jpg` and `gallery-studio-wide-floor.jpg`, the other two studio shots meant to complete this set, are both held back (numbered badge / contact-sheet border). Full studio continuity across all 6 studio images can't be confirmed until those are replaced.

## 9. Does team continuity look convincing?

**Can't be assessed** — 3 of 4 photos are defective, and the 4th was held back for the reasons in §3. All four team slots are still on placeholder art (see the Team screenshot).

## 10. Other defects/observations

Beyond the badge/border contamination: no malformed hands or faces, no distorted tools, no severe blur, no duplicate images, and no content that mismatched its filename among the 7 clean images. The defect pattern is consistent and mechanical (leftover contact-sheet artifacts), not scattered AI-generation errors — which suggests the fix is a proper crop/export of the same source images, not a regeneration.

## 11. Do the installed image URLs return 200?

All 6 installed image URLs return 200. (The other 12 were never wired to a `src`, so there's no URL to check for those — they're intentionally still pointing at generated placeholder art.)

## 12. Build / lint / TypeScript

All three ran clean after the install:
- `npm run lint` — pass, no warnings
- `npx tsc --noEmit` — pass
- `npm run build` — pass

`.next/cache/images` was cleared (not a full `.next` delete) and the production server was restarted before verification.

## 13. Desktop / tablet / mobile QA

**Desktop — pass.** Hero, gallery, and visit sections all render the real photos correctly, sharp, with no stretching or clipping. Screenshots attached.

**Tablet — pass, with one thing worth flagging honestly.** On first pass, a full-page tablet screenshot appeared to show the visit-section storefront photo as a flat tan block instead of the actual image. I did not paper over this — I went and diagnosed it before writing this report, per your instruction to report a mismatch before hiding it. Root cause: that image isn't `priority`-loaded (only the hero image is), so it uses `loading="lazy"`, and the first screenshot's single `fullPage: true` capture scrolled through ~9,200px of page faster than that lazy image could finish loading. I re-tested with an explicit scroll-to-section + load-wait, and separately with a full page walked through in increments before capture: in both cases the image (`naturalWidth`/`naturalHeight` confirmed correct, `complete: true`) renders exactly as expected — same as desktop. This was a screenshot-capture timing artifact, not a site bug. The attached tablet screenshots were recaptured with the scroll-through method and show the fix.

**Mobile — pass.** Recaptured with the same scroll-through method as tablet (to rule out the same lazy-load timing issue). Hero, gallery mix, and visit storefront all render correctly; no broken images, no stretching. Screenshots attached (split top/bottom — the full mobile page is ~11,100px tall).

All three breakpoints were also programmatically checked: every `<img>` element's `naturalWidth`/`naturalHeight` was verified non-zero after a full scroll-through, at all three viewport widths. Zero broken images at any breakpoint.

## 14. Booking flow regression

No regressions. Full walkthrough re-confirmed: `/examples/barbers-salons`, `/examples/barbers-salons/services`, and `/examples/barbers-salons/book` all return 200; service selection, stylist selection, date/time, customer info, review, and demo confirmation all work; service→booking handoff (preselecting a service) and stylist→booking handoff (preselecting a stylist, filtered by specialty) both confirmed working; the `/start` demo-badge link is correct; mobile booking flow renders and functions the same as desktop. None of this touches photography, and nothing here was changed by the photo install.

---

## Recommendation

**61% of this pack failed raw inspection**, all with the same defect signature (numbered reference badges / contact-sheet borders baked into the corners or edges). That's high enough, and consistent enough, that I'd recommend asking for a corrected export of the same source photos rather than patching this pack file-by-file — it reads like an un-cropped contact sheet was exported instead of the final crops, which is a one-step fix on the source side rather than something worth working around repeatedly here.

Specifically, a corrected pack still needs: `team-rowan-ellis.jpg`, `team-jade-whitfield.jpg`, `team-theo-marsh.jpg` (all 3 — plus re-confirm `team-simone-okafor.jpg`'s framing matches the other three once the set is complete), `gallery-style-skin-fade.jpg`, `gallery-style-balayage.jpg`, `gallery-style-textured-crop.jpg`, `gallery-studio-waiting-area.jpg`, `gallery-studio-wide-floor.jpg`, `gallery-detail-shears-comb.jpg`, `gallery-detail-color-painting.jpg`, `gallery-detail-razor-lineup.jpg`.

Rowan Studio stays exactly as approved architecturally, still unlinked from the SHENOVA homepage, still unpublished. Stopping here for your review as instructed.
