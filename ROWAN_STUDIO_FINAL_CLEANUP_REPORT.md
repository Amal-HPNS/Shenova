# Rowan Studio — Final Photography Cleanup Report

**Date:** 2026-08-27
**Status:** Complete. All 18 photography slots now use real photography — zero placeholders remain. Barbers & Salons is still unlinked from the SHENOVA homepage and unpublished, pending your approval.

---

## What was done

**Fix applied:** trimmed the top-edge contact-sheet strip from all 4 team source images, then restored the exact 1200×1500 (4:5) dimensions.

- Measured the actual strip height per image before touching anything: 6px (Rowan) to 7px (Jade, Theo, Simone), sampled across five columns per image, not eyeballed.
- Cropped 10px off the top of each (a small safety margin over the measured 6–7px, still entirely inside blank background — nowhere near hair, faces, or shoulders in any of the four).
- Resized the resulting 1200×1490 images back to the original 1200×1500 — a 0.67% vertical stretch, imperceptible, and not a recomposition of any kind. No content was added, removed, or repositioned beyond that.

## Re-inspection of the cleaned files

Confirmed on all four, re-measured the same way as the original defect was found:

- **White border:** gone. Top-edge pixel sampling across five columns on all four now reads natural photo content from row 0 — zero residual white.
- **Badges / text / captions / watermarks:** none found, on any of the four (checked all four corners at 4x zoom).
- **Contact-sheet artifacts:** none remaining.
- **Malformed faces / AI defects:** none — all four faces read naturally, no warping introduced by the resize.
- **Dimensions:** all four are exactly 1200×1500 (4:5), confirmed.

One expected, pre-existing, non-defect note: `team-simone-okafor.jpg`'s top-right corner still shows a bright window-light bloom (natural backlighting, already identified and cleared in the original inspection round) — this is unrelated to the border fix and isn't a badge or artifact.

All four passed, so per your instruction all four were installed together.

## Files changed

- `public/demos/barbers-salons/rowan-studio/` — added the 4 cleaned team photos: `team-rowan-ellis.jpg`, `team-jade-whitfield.jpg`, `team-theo-marsh.jpg`, `team-simone-okafor.jpg`.
- `src/content/demos/rowan-studio-team.ts` — added `src` to all four `photo` fields, plus updated alt text to describe what's actually in each photo ("...smiling in the studio").

No other file was touched. Gallery, hero, and visit content are exactly as they were after the last install.

## Team section QA — desktop, tablet, mobile

All three checked (screenshots attached for desktop and mobile; tablet reviewed but not included in the requested set). Across all three breakpoints:

- All four portraits render correctly, no white strip, no stretching, no distortion from the crop/resize.
- **Framing/scale:** all four sit in the same 4:5 card, same size, same position in the grid — consistent.
- **Lighting:** all four share warm, soft interior lighting with a blurred background — consistent.
- **Crop:** three of the four (Jade, Theo, Simone) are tight head-and-shoulders crops; Rowan Ellis's is a wider composition (visible tattoos, apron, more torso in frame) — this framing difference was already there in the source photos and wasn't part of what you approved fixing, so I left it alone per "do not aggressively crop or recompose." It reads fine as a team grid, but if you want it tightened to match the other three later, that would be a source-photo change, not a defect fix.
- **Presentation:** all four wear dark clothing against warm interior backdrops, all smiling, all professionally lit — reads as one coordinated shoot.
- Mobile cards stack cleanly with no cropping issues; tablet's 2-column grid holds up with no stretching.

## Cache, lint, TypeScript, build

- `.next/cache/images` cleared before QA (these filenames were reused from the earlier install).
- `npm run lint` — pass, no warnings.
- `npx tsc --noEmit` — pass.
- `npm run build` — pass, all 52 pages generated.
- Server restarted cleanly; all 18 Rowan Studio image URLs return 200; all 9 site routes checked return 200.

## Photography completeness

**Confirmed: all 18 of the 18 intended Rowan Studio photography slots now use real photography.** Zero placeholder `EditorialImage` art remains anywhere in the hero, team, gallery, or visit sections. The fallback system itself is untouched and still available.

`gallery-studio-waiting-area.jpg` was left exactly as installed, per your instruction — no replacement, no redesign.

## Functional regression

Re-ran the full automated walkthrough: service→booking handoff, stylist→booking handoff, the complete 5-step booking flow through demo confirmation, and the `/start` link — all still pass. This change only touched team photo content, so no booking-flow code was touched, and nothing regressed.

---

Rowan Studio's 18-slot photography is complete. Still unlinked from the SHENOVA homepage, still unpublished — stopping here for your approval to publish.
