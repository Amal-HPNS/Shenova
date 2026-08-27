# Harlow Realty Group — Photography Installation Report

Date: 2026-08-27

## Summary

22 of the 25 supplied images were installed and wired successfully. The other 3 — the flagship 9 Marina View Court gallery's images 2, 3, and 4 — are defective as supplied and were **not** installed. Everything else in the demo (layout, typography, colors, spacing, navigation, forms, filters, property data, functionality) is untouched.

## The defect

`9-marina-view-ct-2.jpg`, `9-marina-view-ct-3.jpg`, and `9-marina-view-ct-4.jpg` each have visible filename text baked into the top of the photo itself — real pixel data, not a preview artifact (verified by cropping the raw files directly with no rendering involved). That alone breaks the "no text, no filenames" requirement. But the text is also wrong: each file's caption names a *different* property's filename entirely —

- `9-marina-view-ct-2.jpg` is captioned `78-copper-hollow-ln-1.jpg`
- `9-marina-view-ct-3.jpg` is captioned `arbor-row-pl-1.jpg` / `14-16-m...` (partially cut off)
- `9-marina-view-ct-4.jpg` is captioned `60-birch-hill-ct-1.jpg` / preceded by `...t-1.jpg`

The photographic content below the caption (a kitchen, a living room with a water view, and a bathroom, respectively) does line up with what Marina View Court's gallery needs — but I can't verify that against the real `78-copper-hollow-ln-1.jpg`, `14-16-mill-street-1.jpg`, or `60-birch-hill-ct-1.jpg` files (I checked: those three are clean, correctly-labeled exterior photos of their own listings, unrelated to what's captioned inside the broken files). This looks like a labeling/contact-sheet mix-up from whatever produced the pack, not a one-off crop mistake, so I didn't try to paper over it by cropping the caption off — that would still leave three images I can't confirm actually belong to this listing.

I left Marina View Court's gallery slots 2–4 on the existing placeholder fallback rather than guess. When you have corrected replacements for those three files (or want me to try a crop-based fix instead), send them and I'll wire them the same way as the rest.

## Files added

`public/demos/real-estate/harlow-realty/` (new directory, 22 files):

hero-fairhaven.jpg · neighborhood-wrenfield.jpg · neighborhood-copper-hollow.jpg · neighborhood-lakeside-commons.jpg · neighborhood-old-mill-quarter.jpg · neighborhood-birch-hill.jpg · neighborhood-harbor-row.jpg · agent-dana-whitfield.jpg · agent-marcus-ige.jpg · agent-priya-anand.jpg · 482-aster-lane-1.jpg · 17-cobblestone-way-1.jpg · 9-marina-view-ct-1.jpg · 204-mill-street-1.jpg · 56-lakeside-dr-1.jpg · 1120-birch-hill-rd-1.jpg · 33-elm-court-1.jpg · 78-copper-hollow-ln-1.jpg · 402-harbor-row-pl-1.jpg · 14-16-mill-street-1.jpg · 60-birch-hill-ct-1.jpg · 0-lakeview-parcel-1.jpg

**Not installed** (defective, held pending replacement): 9-marina-view-ct-2.jpg, 9-marina-view-ct-3.jpg, 9-marina-view-ct-4.jpg

## Content files changed

- `src/content/demos/harlow-realty.ts` — added `src` to the hero image, all 6 neighborhood images, and all 3 team photos.
- `src/content/demos/harlow-realty-properties.ts` — added `src` to image 1 of all 12 properties. Marina View Court's images 2–4 were intentionally left unchanged (no `src`), still on the placeholder system.

No component, layout, route, or styling files were touched.

## Were all 25 images mapped? 

No — 22 of 25. See "The defect" above.

## Crop / objectPosition adjustments

None were necessary. Every face in the 3 team headshots is well-centered in the 1:1 circular crop at both desktop and mobile sizes. Every listing/neighborhood/hero photo fits its frame cleanly at the default center-center position — no stretching, no awkward cropping, no clipped subjects observed anywhere in QA.

## Visual problems in the supplied photography

Only the 3-file defect described above. The 22 valid images are clean, well-lit, and distinct from each other — no two neighborhoods or listings look like reused/duplicate shots.

## Consistency with each property's copy

Checked all 12 primary photos against their listing copy — all consistent (starter home reads modest, Cobblestone Way and Birch Hill Court read larger/more upscale, 204 Mill Street and 14-16 Mill Street both correctly show the converted-mill / duplex character, 33 Elm Court shows an actual row of townhouses, 0 Lakeview Parcel shows open land with no structures). Also caught and corrected one mistake of my own mid-install: I initially mis-assigned alt text for 78 Copper Hollow Lane based on the mislabeled caption inside the broken `9-marina-view-ct-2.jpg` file, before verifying the real file directly — the real `78-copper-hollow-ln-1.jpg` is a correct exterior shot, and the description was fixed before wiring anything.

## Placeholders remaining

- **9 Marina View Court** — gallery images 2, 3, and 4 (kitchen / living room / primary bathroom), pending the replacement files described above.
- **All 11 other properties** — gallery images 2 and/or 3 (and image 4 for Old Mill Street's duplex), by design: this 25-image pack intentionally supplied only each non-flagship listing's primary photo, per your own instruction not to duplicate unrelated interiors across properties. This is expected, not a defect.

## Validation results

- `npm run lint` — clean, no errors or warnings.
- `npx tsc --noEmit` — clean, no type errors.
- `npm run build` — succeeded; all 12 property detail routes statically generated.
- Image URL check — all 22 installed image URLs return 200.
- Route check — `/examples/real-estate`, `/examples/real-estate/properties`, and all 12 `/examples/real-estate/properties/[slug]` routes return 200.
- Functional re-test (hero search → filter handoff, reset, empty state, property navigation, gallery, Request Showing submit, similar properties, What's My Home Worth submit, contact CTA submit, neighborhood deep-link, mobile filter sheet, /start link) — all passed, no regressions from the photography install.

## Untouched, as instructed

Real Estate remains unlinked from the SHENOVA homepage. The SHENOVA homepage, Ember Kitchen, Apex Auto, and Stone Ridge were not touched. Barbers & Salons has not been started.
