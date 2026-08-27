# Stone Ridge Construction — Final Photography Install Report

All 18 images from `stoneridgephotopack.zip` are installed and wired into
the live site. Lint, `tsc --noEmit`, `npm run build`, and every route/
image URL all pass. But the visual QA pass turned up real defects baked
into the source photography itself — not something I can fix by
adjusting crops or config, so I'm flagging them clearly below rather than
approving the pack as finished. Screenshots at the end show exactly what
you'd see live.

## Files changed

- `public/demos/contractors/stone-ridge/` — new directory, all 18 JPGs
  from the ZIP, filenames unchanged.
- `src/content/demos/stone-ridge.ts` — added `src` (and, where the
  photo's actual content was more specific than the placeholder alt
  text, a refined `alt`) to `hero.image`, `services.items[0/1/2].image`
  (Roofing/Remodeling/Concrete), and `about.image`. No other field
  changed.
- `src/content/demos/stone-ridge-projects.ts` — added `src` to every
  project's `images[]` entries and, for the Ashford flagship, its
  `beforeAfter.before`/`.after`. No copy, slug, category, or structure
  changed.

Nothing else touched — no component, layout, route, or other content
file was modified. Ember Kitchen, Apex Auto, the SHENOVA homepage, and
`/start` are untouched and still return 200.

## Were all 18 images wired? Yes

Every filename from your list matched exactly, extracted cleanly, and
is now referenced by its corresponding `ImageRef`. All 18 raw files and
every Contractors route return `200` (checked directly with `curl`
after a fresh server restart with the image-optimization cache
cleared).

## Content consistency: no mismatches

I compared each photo against its project/service copy before wiring
anything in. Every one matches — roofing/remodeling/concrete service
shots match their sections, the metal-roof photo genuinely shows a
standing-seam metal roof, the bathroom photo shows a walk-in shower,
etc. Nothing needed flagging here, so nothing was rewritten.

## Before/after slider: works correctly, not reversed

Confirmed directly: `project-ashford-roof-before.jpg` shows the older,
weathered, streaked roof; `project-ashford-roof-after.jpg` shows a
clean, newer-looking roof, shot from a closely matched angle (same
chimney, same roofline) so the comparison reads clearly as you drag the
handle. This part of the pack is genuinely well done.

## Genuine defects found (please read before approving)

These are baked into the delivered JPGs, not something wiring or
`objectPosition` can fix — cropping them out would mean cropping into
the main subject, and in most cases full-page-height object-cover means
the defect stays visible regardless of horizontal crop position.

**1. A black numbered reference badge is burned into 14 of the 18
photos** (a white number 1–12, 17, or 18 on a black square, top-left
corner — looks like an internal proofing/contact-sheet numbering that
was never removed before export). It's fully visible on the hero image
(screenshot #2 below) and on the Ashford before/after images. On most
service and project cards the badge happens to fall mostly outside the
object-cover crop and only a small sliver remains at the very corner —
visible on close inspection (screenshot #3) but easy to miss at a
glance. Clean, unaffected: `project-ashford-roof-01/02/03.jpg` and
`project-cedar-ridge-foundation.jpg` — those four have no badge.

**2. The literal filename is burned into 4 photos as visible caption
text**, not metadata — an actual text banner rendered under the photo:
`project-northfield-bathroom.jpg`, `project-ashford-basement.jpg`,
`project-riverton-driveway.jpg`, `project-brookline-patio.jpg`. This is
the most serious issue in the pack — it's large, fully legible, and
shows on every placement that photo appears (card thumbnail, gallery,
and detail-page hero — see screenshots #7, #14). It reads as a broken
site to a visitor.

**3. Both Ashford before/after photos have a partially cropped caption
strip at the very bottom edge** — mostly trimmed off already but a thin
white band with illegible partial text remains, visible in the slider
at every drag position (screenshot #11–13).

**4. All 18 images are well under the requested minimum resolution.**
Every file is between roughly 130–530px on a side; the asset list
asked for 1600×1200 minimum (2400×1350 for the hero). At their actual
render sizes — especially the hero, which fills the full page width —
this shows as visible softness rather than crisp photography (most
visible on the hero and the full-width detail-page images).

None of these are something I should silently paper over with a crop
change, since (1) the numbered badges and filename captions are
readable text baked into the pixels, and cropping enough to guarantee
they never appear across every breakpoint would mean cropping well into
the actual subject on some photos, and (2) resolution can't be fixed in
software without visible upscaling artifacts. My recommendation is a
clean replacement pack for at least the 4 filename-caption images and
the 2 before/after images, ideally re-exported at the originally
requested resolutions with any proofing/reference numbering removed —
same pattern as the Apex Auto BMW photo replacement earlier in this
project.

## Validation performed

- `npm run lint` — clean.
- `npx tsc --noEmit` — clean.
- `npm run build` — succeeds; static generation confirmed for the
  homepage, services page, and all 9 project detail pages.
- All 18 raw image URLs under `/demos/contractors/stone-ridge/` — `200`.
- Every Contractors route, plus `/examples/automotive`,
  `/examples/restaurant`, `/`, and `/start` — `200`.
- Next.js image-optimization cache was cleared before this retest (the
  known `minimumCacheTTL` staleness issue from earlier in this project)
  and the server restarted, so what's in the screenshots below is
  guaranteed current, not cached.
- Visual QA performed directly against the rendered site, not assumed:
  desktop (1440px), tablet (834px), and mobile (390px) — homepage,
  services page, projects gallery with category filtering, the Ashford
  case-study page (gallery + before/after slider), and an individual
  project detail page. No stretching, no broken images, no accidental
  cropping of the main subject anywhere. The only visual defects found
  are the ones described above, all inherited from the source photos.

## Screenshots

Sending desktop, tablet, and mobile screenshots next, in this order:
full homepage (desktop/mobile), hero close-up (showing badge defect
#1), services section, services page, recent projects section, full
projects gallery (desktop/mobile, showing filename-caption defect #2),
Ashford case-study page (desktop/tablet/mobile) with its gallery and
before/after slider, and the Northfield bathroom detail page close-up
(showing defect #2 at full size).

Contractors is **not** linked from the SHENOVA homepage. Real estate was
not started. Nothing beyond the two content files and the new image
folder was touched.
