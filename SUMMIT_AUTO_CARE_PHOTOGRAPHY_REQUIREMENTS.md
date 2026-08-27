# Summit Auto Care — Photography Requirements

No code or content was touched to produce this — it's a spec only. All 26 image slots in the current build still render generated placeholder art; nothing has a `src` set yet.

One correction to my last report while I'm in here: I said services.suspension only appeared on the full Services page, not the homepage grid. That was wrong — the homepage shows the **first 6** services in array order (Diagnostics, Brake Service, Engine Repair, AC & Heating, Oil & Maintenance, **Suspension & Steering**), so Suspension *is* homepage-visible. Only Electrical Repair and Tire Service are Services-page-only. That distinction matters below for what counts as "high visibility."

## Direction, in one paragraph

One real independent shop, shot consistently: clean, organized, bright-but-controlled lighting (not harsh flash, not moody/dark), modern equipment, technicians actually doing something (not posed/staring at camera), ordinary daily-driver vehicles (sedans, SUVs, trucks, crossovers — nothing exotic), navy-and-amber-compatible color temperature (cool-neutral ambient light with warm equipment/accent tones reads best against the site's palette, but don't force literal navy/amber props into the shots — the site supplies the color, the photos supply the credibility). No logos, no dealership or manufacturer branding, no readable plates, no baked-in text, no watermarks, no fake certification signage, no race-shop or supercar imagery, no grimy-stereotype shop, no stock-photo handshakes.

## Slots that need NO photography

Confirmed by reading the actual component code, not assumed:

- **Common Problems** — text-only cards (symptom + one-line explanation + arrow icon). No image slot exists.
- **Team** — Summit's content model has no `TeamMember`/portrait type at all (unlike Rowan Studio). No team photography needed.
- **Request Service** — the form section is a plain dark panel, no imagery.
- **Storefront/exterior** — not a slot in the current build. Worth having eventually if you want a "Visit" section redesign later, but that's a code change, not part of this pack.

## Full photography pack (26 images)

All paths are relative to `public/demos/automotive-services/summit-auto-care/`. "Reuse candidate" means a same-subject photo shot elsewhere in the pack that could plausibly be cropped/reused here if you want to shoot fewer total setups — not that it's already wired that way in code.

### Hero (1)

| Filename | Depicts | Aspect | Dimensions | Appears | Must be unique? | Reuse candidate? | Composition notes |
|---|---|---|---|---|---|---|---|
| `hero-shop-bay.jpg` | Wide shot of a clean service bay — a vehicle on a lift or in a bay, a technician actively working, modern equipment visible in the background | Landscape, wide (crops to whatever the viewport is via object-cover — shoot wide) | 2400×1350 or larger | Homepage hero, full-bleed background | Yes | No | This is the first thing anyone sees — your best single shot. Leave visually "quiet" negative space in the upper-left third (that's where the headline and CTAs sit over a dark gradient); avoid tools, faces, or bright equipment cluttering that zone. Keep the shop genuinely clean for this one even if other shots show more normal working mess. |

### Services (8)

Shown on the homepage grid (first 6, in this order) and again, larger, on the full Services page (all 8). Because all 8 render one after another on the same scrolling Services page, near-duplicate images next to each other will read as repetitive — so treat "must be unique" as effectively yes for all 8, even though the architecture doesn't technically enforce it.

| Filename | Depicts | Aspect | Dimensions | Appears | Must be unique? | Reuse candidate? | Composition notes |
|---|---|---|---|---|---|---|---|
| `service-diagnostics.jpg` | Scan tool plugged into a vehicle's OBD port, screen visible but not readable/legible text | 4:3 landscape | 1200×900 | Homepage grid + Services page | Yes | Could crop from `work-diagnostics.jpg` if you'd rather shoot one diagnostics setup than two | Screen glow is a nice visual anchor; keep the dash/interior generic (no manufacturer logo visible) |
| `service-brakes.jpg` | Hands installing or inspecting a brake caliper/rotor, wheel off | 4:3 landscape | 1200×900 | Homepage grid + Services page | Yes | Could crop from `work-brake-job-01.jpg` | Close enough to read as "brake work" at a glance, not so close it looks identical to the before/after pair |
| `service-engine.jpg` | Open engine bay, technician's hands working on a visible component | 4:3 landscape | 1200×900 | Homepage grid + Services page | Yes | Could crop from `work-timing-belt.jpg` or `work-cooling-system.jpg` | Avoid a hood-up "empty engine bay" shot — needs a person actively doing something to feel like a service, not a stock photo |
| `service-ac-heating.jpg` | Technician connecting a manifold gauge / recharge station to a vehicle's AC system under the hood | 4:3 landscape | 1200×900 | Homepage grid + Services page | Yes | Could crop from `work-ac-repair.jpg` | The gauge/hose equipment is the visual tell for "AC service" — keep it in frame and legible |
| `service-oil-maintenance.jpg` | Oil draining into a catch pan, or a technician holding a new oil filter, under a lifted vehicle | 4:3 landscape | 1200×900 | Homepage grid + Services page | Yes | Could crop from `work-oil-change.jpg` | This is the most "routine" service — a bit of warm light on the oil itself helps it not look identical to the brake/suspension shots which are also under-car |
| `service-suspension.jpg` | Technician inspecting or replacing a strut/shock on a lift, wheel off | 4:3 landscape | 1200×900 | Homepage grid + Services page | Yes | Could crop from `work-struts.jpg` | Homepage-visible — don't deprioritize this one |
| `service-electrical.jpg` | Multimeter or battery tester connected to a vehicle's battery/terminals | 4:3 landscape | 1200×900 | Services page only (not homepage grid) | Yes | Could crop from `work-alternator-01.jpg` or `-02.jpg` | Lower visibility than the six above — reasonable place to reuse a work photo if you're trying to cut the shoot down |
| `service-tires.jpg` | Technician mounting or balancing a tire on a wheel machine | 4:3 landscape | 1200×900 | Services page only (not homepage grid) | Yes | Could crop from `work-tires.jpg` | Same — lower visibility, good reuse candidate |

### Work / Completed jobs (16, across 9 jobs)

This is the section that has to feel like "real completed work," so unlike Services, these should NOT be reused from anywhere else — a repeated photo here would undercut the "legitimate shop work" impression the whole section exists to create.

| Filename | Depicts | Aspect | Dimensions | Appears | Must be unique? | Reuse candidate? | Composition notes |
|---|---|---|---|---|---|---|---|
| `work-brake-job-01.jpg` | New pad/rotor installed on a sedan's wheel, wheel still off | 4:3 | 1200×900 | Homepage Recent Work (featured) + gallery main image | Yes | No | This is the flagship job — also feeds `service-brakes.jpg` if you reuse it there |
| `work-brake-job-02.jpg` | Close-up of the installed caliper/rotor from a different angle | 4:3 | 1200×900 | Work detail gallery only | Yes | No | Genuinely a second angle, not a crop of `-01` |
| `work-brake-job-03.jpg` | Technician torquing the wheel back on, job wrapping up | 4:3 | 1200×900 | Work detail gallery only | Yes | No | Shows completion — wheel going back on reads as "finished," not mid-repair |
| `work-diagnostics.jpg` | Scan tool connected to a hatchback's OBD port | 4:3 | 1200×900 | Work gallery + detail | Yes | Feeds `service-diagnostics.jpg` if reused there | Different vehicle body style than the diagnostics service photo helps it not feel duplicated even if visually similar |
| `work-timing-belt.jpg` | Technician replacing a timing belt/water pump on an SUV engine | 4:3 | 1200×900 | Homepage Recent Work (featured) + gallery | Yes | Feeds `service-engine.jpg` if reused there | |
| `work-ac-repair.jpg` | Recharging a sedan's AC system | 4:3 | 1200×900 | Work gallery + detail | Yes | Feeds `service-ac-heating.jpg` if reused there | |
| `work-alternator-01.jpg` | New alternator installed on a pickup truck engine | 4:3 | 1200×900 | Homepage Recent Work (featured) + gallery main image | Yes | No | Flagship of the second before/after pair |
| `work-alternator-02.jpg` | Technician testing the charging system after the repair (multimeter/tester in frame) | 4:3 | 1200×900 | Work detail gallery only | Yes | No | Could be dropped (the gallery works fine with 1 image) rather than reused, if you need to cut the pack down |
| `work-struts.jpg` | New front strut installed on a sedan's suspension | 4:3 | 1200×900 | Work gallery + detail | Yes | Feeds `service-suspension.jpg` if reused there | |
| `work-oil-change.jpg` | Technician performing an oil change on a crossover | 4:3 | 1200×900 | Work gallery + detail | Yes | Feeds `service-oil-maintenance.jpg` if reused there | |
| `work-tires.jpg` | Mounting a new tire onto a sedan's wheel | 4:3 | 1200×900 | Work gallery + detail | Yes | Feeds `service-tires.jpg` if reused there | |
| `work-cooling-system.jpg` | Replacing a coolant hose on an SUV engine | 4:3 | 1200×900 | Work gallery + detail | Yes | No strong pairing — fine standing alone | Lowest-priority single image in the full pack if something has to be cut |

### Before / After (4, two pairs)

The slider clip-reveals the "before" layer over the "after" layer at the same position/scale — so the pair genuinely needs to be the same setup, not just thematically related. This is the single most important composition rule in the whole pack.

| Filename | Depicts | Aspect | Dimensions | Appears | Must be unique? | Reuse candidate? | Composition notes |
|---|---|---|---|---|---|---|---|
| `work-brake-job-before.jpg` | Worn, scored rotor and thin pad, pre-service | 4:3 | 1200×900 | Before/After slider on the brake job's detail page | Yes | No | **Same vehicle, same wheel, same camera distance/angle/height, same lighting as `-after`.** Tripod or fixed-position shot if at all possible — even small framing drift between the pair looks like a glitch once the slider reveals it. |
| `work-brake-job-after.jpg` | New rotor and pad, post-service | 4:3 | 1200×900 | Before/After slider | Yes | No | Must match `-before` framing exactly — see above |
| `work-alternator-before.jpg` | Corroded/dirty battery terminal, pre-service | 4:3 | 1200×900 | Before/After slider on the alternator job's detail page | Yes | No | Same rules as the brake pair: same engine bay, same camera position, same lighting as `-after` |
| `work-alternator-after.jpg` | Clean new battery and terminal, post-service | 4:3 | 1200×900 | Before/After slider | Yes | No | Must match `-before` framing exactly |

### About / Shop (1)

| Filename | Depicts | Aspect | Dimensions | Appears | Must be unique? | Reuse candidate? | Composition notes |
|---|---|---|---|---|---|---|---|
| `about-shop-team.jpg` | Two or more technicians reviewing a diagnostic report or discussing a job together, inside the shop | 4:3 | 1200×900 | Homepage About section | Yes | No | The filename says "team" but this is NOT a portrait slot — it's a candid working shot, wider than a headshot. Genuine interaction (looking at a tablet/clipboard together) beats posed smiling-at-camera. |

## Reusability — keeping this a general base, not a collision/smog shop

Nothing in this pack should be shot in a way that only makes sense for Summit specifically. Concretely: don't dress the shop in Summit-branded signage that would need to be cropped out later; keep vehicles ordinary and varied (not all the same make/model); keep the "before" damage in both before/after pairs mechanical/wear-based (worn brakes, corroded terminal) rather than collision damage, so a future collision-shop version isn't stuck with mismatched "wear" photography — it would shoot its own dent/paint before/after pairs using this same architecture, not reuse these. The hero, about, and work-gallery patterns all carry over untouched to a collision or smog transformation; only the service-specific and job-specific photos would need swapping.

## Two lists

### FULL PACK (26 images — leaves zero placeholders)

`hero-shop-bay.jpg` · `service-diagnostics.jpg` · `service-brakes.jpg` · `service-engine.jpg` · `service-ac-heating.jpg` · `service-oil-maintenance.jpg` · `service-suspension.jpg` · `service-electrical.jpg` · `service-tires.jpg` · `about-shop-team.jpg` · `work-brake-job-01.jpg` · `work-brake-job-02.jpg` · `work-brake-job-03.jpg` · `work-brake-job-before.jpg` · `work-brake-job-after.jpg` · `work-diagnostics.jpg` · `work-timing-belt.jpg` · `work-ac-repair.jpg` · `work-alternator-01.jpg` · `work-alternator-02.jpg` · `work-alternator-before.jpg` · `work-alternator-after.jpg` · `work-struts.jpg` · `work-oil-change.jpg` · `work-tires.jpg` · `work-cooling-system.jpg`

### MINIMUM PREMIUM PACK (13 images — everything visible without scrolling into secondary pages, plus one working before/after)

`hero-shop-bay.jpg` · `about-shop-team.jpg` · `service-diagnostics.jpg` · `service-brakes.jpg` · `service-engine.jpg` · `service-ac-heating.jpg` · `service-oil-maintenance.jpg` · `service-suspension.jpg` (all 6 homepage-visible services) · `work-brake-job-01.jpg` · `work-timing-belt.jpg` · `work-alternator-01.jpg` (the 3 featured homepage work thumbnails) · `work-brake-job-before.jpg` · `work-brake-job-after.jpg` (one working before/after)

Optional +2 to demonstrate a second before/after: `work-alternator-before.jpg` · `work-alternator-after.jpg`

## Recommendation

26 images is a genuinely small pack — smaller than Rowan Studio ended up with across its two rounds. I'd do the full pack in one shoot/generation rather than phasing it: the minimum pack leaves `service-electrical.jpg`, `service-tires.jpg`, and every non-featured work job as visible placeholder art on pages real visitors will still reach (the Services page and the Work gallery), which undercuts the "fully finished" impression you're going for. The only piece worth treating as genuinely optional is the second before/after pair (alternator) — one working slider is enough to prove the feature; a second is a nice-to-have, not a gap.

Send the ZIP whenever it's ready — I'll verify the exact file count, do the raw-pixel inspection pass, wire whatever passes, run full QA, and report back before touching the homepage link.
