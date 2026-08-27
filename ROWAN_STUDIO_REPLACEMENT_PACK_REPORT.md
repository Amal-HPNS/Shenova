# Rowan Studio — Replacement Pack Installation Report

**Date:** 2026-08-27
**Source file:** `rowanstudioreplacementpack.zip` (uploaded as `e7f6ba02-rowanstudioreplacementpack.zip`)
**Status:** 8 of 12 replacements installed. Team portraits held back — new defect found. Barbers & Salons remains unlinked from the SHENOVA homepage, unpublished, pending your review.

---

## 1. Did the ZIP contain exactly the 12 expected files?

**Yes.** `unzip -l` confirmed exactly the 12 filenames you listed, no extras, no substitutions, no `harlowmarinaviewreplacements.zip` contamination.

## 2. Did all 12 pass raw inspection?

**No — 4 of 12 failed.** All 4 are the team portraits, and all 4 fail for the **same reason**: a thin, uniform strip of near-pure-white pixels along the top edge of every image — a leftover contact-sheet border, the same defect family as the first pack, just thinner and edge-only this time rather than a corner badge.

This wasn't a visual guess — I measured it: sampling the top-center column of pixels on all 12 images, all 8 gallery replacements start with natural photo content in row 0 (values like `(26,16,7)`, `(6,6,6)` — normal dark tones), while all 4 team photos start with near-white values (`(250,250,250)` to `(254,254,254)`) for a consistent **6 pixels**, fading into the real photo by around row 10–14. The border appears only on the top edge — bottom, left, and right edges are clean on all 4.

| Filename | Result |
|---|---|
| `team-rowan-ellis.jpg` | **Fails** — 6px white contact-sheet border strip, top edge only |
| `team-jade-whitfield.jpg` | **Fails** — 6px white contact-sheet border strip, top edge only |
| `team-theo-marsh.jpg` | **Fails** — 6px white contact-sheet border strip, top edge only |
| `team-simone-okafor.jpg` | **Fails** — 6px white contact-sheet border strip, top edge only |
| All 8 gallery files | **Pass** — clean top-to-bottom, no badges, no borders, no watermarks, no captions |

I did not crop around this to force it through, per your instruction. Per your own rule in section 3 ("If all four pass, install ALL FOUR together... do not install only part of the team set unless I approve it") — since none of the four passed cleanly, **none were installed**. The Team section is unchanged from before: all four slots still on placeholder art.

One thing worth naming plainly: this is a much smaller defect than the last pack's — 6 pixels out of a 1500px-tall image, sitting well above anyone's hairline, in empty background. It's fully outside the portrait itself. I'm flagging it rather than deciding on my own to trim it, because you were explicit both times about not cropping around defects — but if you'd rather I just crop 8–10px off the top of all four (uniformly, so the crop itself doesn't become a new continuity mismatch) instead of requesting a third pack, say the word and I'll do it in the next pass.

## 3. Team continuity assessment (for when this is resolved)

Since all four failed on the same defect, I couldn't do a full install-and-compare, but from the raw files: lighting, background treatment, and photographic style are notably more consistent across this set than the first attempt — all four share a similar softly-blurred interior background, warm directional lighting, and comparable color grading. Framing is close but not identical: Rowan Ellis's shot is a noticeably wider composition (visible tattoos, leather apron, more of the chest/shoulders in frame) versus the tighter head-and-shoulders crops on Jade, Theo, and Simone — the same framing note I raised on the first pack. Worth a look whenever this set is finalized, but it's a minor issue next to the border defect.

## 4. Were all four team portraits installed?

**No.** None were installed this round — see §2.

## 5. Do all 18 Rowan Studio photography slots now use real photos?

**14 of 18.** The hero, storefront, and all 12 gallery slots are now real photography. The 4 team slots remain on placeholder `EditorialImage` art, pending a corrected set.

## 6. Do any placeholders remain?

**Yes — the 4 team member photos only.** Every other slot (hero, all 12 gallery images, storefront) is real photography. The gallery has zero placeholder cells remaining. The `EditorialImage` fallback system itself was not touched or removed — it's still available for future content, exactly as designed.

## 7. Exactly which files on disk changed

New files added to `public/demos/barbers-salons/rowan-studio/`:
`gallery-style-skin-fade.jpg`, `gallery-style-balayage.jpg`, `gallery-style-textured-crop.jpg`, `gallery-studio-waiting-area.jpg`, `gallery-studio-wide-floor.jpg`, `gallery-detail-shears-comb.jpg`, `gallery-detail-color-painting.jpg`, `gallery-detail-razor-lineup.jpg` (8 files).

The 6 previously-approved files in that directory were **not touched**: `hero-studio-interior.jpg`, `visit-storefront-exterior.jpg`, `gallery-style-blowout-waves.jpg`, `gallery-studio-chairs.jpg`, `gallery-studio-styling-station.jpg`, `gallery-detail-hands-fade.jpg`.

No team photo files were copied anywhere — the 4 rejected files stay outside the public directory, same as the first pack's rejects.

## 8. Exactly which content/code files changed

Only `src/content/demos/rowan-studio-gallery.ts` — the remaining 8 of 12 gallery entries got a `src` field added (skin-fade, balayage, textured-crop, waiting-area, wide-floor, shears-comb, color-painting, razor-lineup). The other 4 entries in that file (blowout-waves, chairs, styling-station, hands-fade) were already wired from the first pass and are unchanged.

`src/content/demos/rowan-studio-team.ts`, `rowan-studio.ts`, and `visit-section.tsx` were **not touched** — no team images to wire this round, and hero/visit were already correct.

No layout, color, typography, spacing, routing, pricing, or booking-flow files were touched anywhere.

## 9. Did alt text need changes?

Yes, for the 8 newly-wired gallery entries — updated to describe the actual photo content instead of the generic placeholder description (e.g. "Clean skin fade with a sharp lineup" became "...shown in profile"; the waiting-area alt text was rewritten to "Lounge seating area with a leather sofa, armchair, and plants" to match what's actually in that photo). Nothing else was changed.

## 10. Did objectPosition need adjustment?

No. All 8 images dropped into their existing `aspect` containers cleanly at their supplied dimensions (1200×900, 1200×1600, or 1600×900, matching each slot's spec exactly) with no cropping/positioning overrides needed.

## 11. Does team continuity look convincing?

Can't be fully assessed yet — all 4 are held back on the same defect. See §3 for what I can tell from the raw files.

## 12. Does studio continuity still look convincing?

**Yes, largely — with one honest note.** The new `gallery-studio-wide-floor.jpg` matches the established look extremely well: black leather barber chairs, brass wall sconces, warm wood flooring, cream walls, plants — it reads as the same room as the hero and the two previously-installed studio shots.

`gallery-studio-waiting-area.jpg` passed raw inspection cleanly (no defect), but its palette leans further from the rest of the studio than I'd expect for a "same physical space" read: brown leather sofa, black mid-century armchair, black coffee table, framed black-and-white art — no brass, no black barber chairs, a noticeably cooler/darker overall tone than the ivory-and-brass look everywhere else. It's a plausible separate lounge area in the same studio, so I installed it since it has no pixel-level defect, but I want to flag the palette gap honestly rather than let it pass silently. If you'd like it swapped for something closer to the established palette, let me know.

The 8 style/detail-work gallery shots (skin fade, balayage, textured crop, shears/comb, color painting, razor lineup — plus the already-installed blowout waves and hands-fade) are close-up work/style shots without much environment visible, so studio-palette continuity mostly doesn't apply to them; they read as professional, consistent salon photography.

## 13. Any AI defects remaining noticeable?

None found. Hands (in `gallery-detail-color-painting.jpg` and `gallery-detail-razor-lineup.jpg`) were checked at high zoom — correct finger count, natural joints and skin texture, no melted or extra digits. Tools (shears in `gallery-detail-shears-comb.jpg`, the razor in `gallery-detail-razor-lineup.jpg`) are correctly shaped with no distortion. No duplicated objects, no unrealistic hair, no severe softness, no strange crops across any of the 8 installed images.

## 14. Do all 18 image URLs return 200?

**All 14 currently-wired image URLs return 200** (the 6 from the first pass plus the 8 installed this round). The 4 team slots have no `src` set — there's no URL to check for those; they're intentionally still pointing at generated placeholder art.

## 15. Lint / TypeScript / Build

All three passed clean:
- `npm run lint` — pass, no warnings
- `npx tsc --noEmit` — pass
- `npm run build` — pass, all 52 pages generated successfully

`.next/cache/images` was cleared before verification (same-named files were being replaced in concept, though in practice these 8 filenames were new — the cache clear was done regardless, per your instruction, and the server was restarted cleanly).

## 16. Desktop / tablet / mobile QA

**Desktop — pass.** Hero and visit unchanged and correct. Gallery shows all 12 real photos with zero placeholder cells, no stretching, no clipping, masonry layout holds up. Team section correctly shows all four still on uniform placeholder — no partial mixing. Services and booking pages unaffected.

**Mobile — pass.** Same scroll-through capture method used to rule out lazy-load timing artifacts (as flagged and resolved in the previous round). Gallery renders all 12 real photos correctly stacked, team section correctly uniform placeholder, booking flow renders and functions.

**Tablet — pass.** Full page recaptured with the scroll-through method; no lazy-load rendering issues found anywhere on the page.

All three breakpoints were also checked programmatically: every `<img>` element's `naturalWidth`/`naturalHeight` verified non-zero after a full scroll-through. **14 real images at each breakpoint, zero broken.**

## 17. Booking regression

No regressions. Automated walkthrough confirmed: service→booking handoff (Balayage preselected via `?service=balayage`), stylist→booking handoff (Jade Whitfield preselected via `?stylist=jade-whitfield`), the full 5-step flow (service → stylist → date/time → contact info → review) through to the demo confirmation screen, and the `/start` demo-badge link — all working. All 9 site routes (homepage, all 4 demo homepages, barbers-salons services/book, and the automotive/contractors/real-estate index pages) return 200.

---

## Summary / recommendation

Gallery is done: all 12 slots now carry real photography, cleanly inspected, cleanly installed, no regressions anywhere else on the site. Team is the one piece left — all 4 portraits have the same small (6px) white top-edge border, so none were installed, matching your own "all four or none" rule.

Given how minor and mechanically uniform this particular defect is (a thin strip, same size, same edge, well clear of any face), I'd frame this differently than the first pack's 61% failure: rather than automatically requesting a third full pack, it's worth deciding whether you'd like me to just trim 8–10px off the top of all four uniformly (a content-neutral fix, not "cropping around" anything since there's no content there to hide) — or whether you'd rather have a clean re-export. Either way, I made the call not to do that trim without checking with you first, since you were explicit twice about not cropping around defects on your own initiative.

Rowan Studio stays exactly as architecturally approved, still unlinked from the SHENOVA homepage, still unpublished. Stopping here for your review as instructed.
