# Harlow Realty Group — Real Estate Demo Build Report

Direction A ("Harlow Realty Group") is fully built at `/examples/real-estate`,
using placeholder `EditorialImage` art everywhere a real photo would go — no
photography exists yet. Lint, `tsc --noEmit`, and `npm run build` all pass.
Real Estate is **not** linked from the SHENOVA homepage, and Barbers & Salons
has not been started, per your instructions.

## Files created

**Content (typed, reusable architecture):**
- `src/content/demos/real-estate-demo-types.ts` — `RealEstateDemoContent`,
  `Property`, `Neighborhood`, `AgentProfile` types
- `src/content/demos/harlow-realty.ts` — brand, nav, hero/search, buy/sell,
  neighborhoods, team, why-us, request-showing, contact CTA, visit, footer,
  demo badge
- `src/content/demos/harlow-realty-properties.ts` — 12 fictional listings,
  a separate typed array (same reasoning as Apex Auto's inventory and Stone
  Ridge's projects — swapping in a real client's listings is a one-file change)

**Components** (`src/components/demos/real-estate/`, 18 files): `harlow-nav`,
`harlow-hero`, `property-search-form`, `featured-listings`, `property-card`,
`buy-sell-section`, `home-value-form`, `neighborhoods-section`, `team-section`,
`why-us-section`, `contact-cta-section`, `harlow-footer`, `mobile-action-bar`,
`property-filters`, `properties-browser`, `property-gallery`,
`request-showing-form`, `similar-properties`, `location-map-block`

**Routes** (`src/app/examples/real-estate/`): `layout.tsx`, `page.tsx`,
`harlow-fonts.css`, `properties/page.tsx`, `properties/[slug]/page.tsx`

**Shared files extended** (not restaurant/automotive/contractor-specific,
same files those three demos also extend): `shared-demo-types.ts` — added
`harbor`/`wheat`/`sage`/`mist` placeholder variants; `editorial-image.tsx` —
added matching palette recipes for those four variants. `package.json` —
added `@fontsource-variable/inter`.

Nothing else was touched. Confirmed directly: Ember Kitchen, Apex Auto,
Stone Ridge, `/start`, and every SHENOVA homepage component (`hero.tsx`,
`what-we-build.tsx`, `portfolio.tsx`, `pricing.tsx`, `nav.tsx`, `footer.tsx`,
etc.) have file-modification timestamps predating this build — none of them
were written to.

## Brand & architecture notes

- Palette: teal `#1F5A4E` (primary) + restrained gold `#C99A44` (accent),
  bright `#FFFFFF`/`#F6F5F2` backgrounds — distinct from every other demo's
  palette family.
- Typography: **Inter Variable** carries both headings and body copy — a
  deliberate difference from the other three demos, which pair a distinct
  display face on headings with SHENOVA's own Plus Jakarta Sans left running
  underneath for body text. Your brief asked for "a single humanist
  sans-serif system," so Harlow's layout wrapper sets the Inter font
  directly instead of falling back to `font-sans`.
- The hero search is real and wired: submitting it navigates to
  `/properties` with `location`/`propertyType`/`minPrice`/`maxPrice` query
  params, which the properties page reads as its initial filter state —
  same handoff pattern as Apex Auto's quick search → inventory browser.
- `PropertyStatus` only has `"For Sale"` and `"Pending"` — no `"Sold"` value
  exists in the type at all. Showing fictional sold listings would read as
  an implied sales-volume/track-record claim, which your honesty
  requirements explicitly bar, so I designed that possibility out rather
  than just avoiding it in the data.
- The "What's My Home Worth?" flow starts collapsed behind a button so it
  doesn't visually compete with the Sell copy, expands into a real form
  inline, and its confirmation panel explicitly names what a live version
  could connect to (an agent review, a CMA workflow, a property-data
  service) — never a generated number.
- Land parcel listings (one exists: 0 Lakeview Parcel) suppress the
  beds/baths fields everywhere — cards, filters still work as expected, but
  neither the card nor the detail page shows "0 bd · 0 ba," since that
  reads like a data error rather than a correct absence.
- Agent contact block on every property detail page shows the team's lead
  agent (`team.members[0]`) — properties aren't individually assigned to an
  agent, keeping the data model simple while still satisfying the "agent
  contact block" requirement.

## Validation performed

- `npm run lint` — clean.
- `npx tsc --noEmit` — clean.
- `npm run build` — succeeds; all 12 property detail pages statically
  generated alongside the homepage and properties page.
- All Real Estate routes (homepage, properties, all 12 property detail
  pages) and every existing route (`/`, `/start`, restaurant, automotive,
  contractors) — `200`.
- Functional QA via Playwright (not just visual glance):
  - Hero search → navigates to `/properties` with correct query params;
    filtered results match (tested: Wrenfield + $350k–$550k → correctly
    returns just 482 Aster Lane).
  - Reset Filters → returns to all 12 listings.
  - Empty state → an impossible combination (Wrenfield + Land) correctly
    shows "No homes match those filters," and its own Reset Filters button
    also works.
  - Property card → detail page navigation matches the clicked card's slug.
  - Gallery prev/next and thumbnail clicks update the active image and
    counter.
  - Request-showing form submits → `role="status"` confirmation stating
    nothing was actually sent, with a working "Start Over."
  - Home-value form submits → same honest confirmation pattern.
  - Homepage contact CTA form submits → same honest confirmation pattern.
  - Neighborhood cards → link to the properties page pre-filtered to that
    neighborhood.
  - The SHENOVA demo badge's "Build a site like this →" → `/start`.
  - Mobile filter sheet: opens as a full-screen drawer, all five fields
    present, updates the "Show N Homes" count live as filters are applied
    (tested: Birch Hill → correctly shows "Show 2 Homes").
- Desktop (1440px), and mobile (390px) visually reviewed section-by-section
  against the actual rendered site, not assumed.

## An honest note on one screenshot artifact

While reviewing the mobile property-detail screenshot, a full-page capture
briefly appeared to show the site's nav bar duplicated in the middle of the
page. I did not take that at face value — I checked the DOM directly
(exactly one `<header>` element exists) and re-captured that scroll
position as a plain viewport screenshot instead of a stitched full-page one.
It's the nav's normal fixed/sticky behavior staying pinned during scroll,
identical to every other demo, misrendered only by the full-page screenshot
tool's stitching process. Not a site defect.

## Photography — none exists yet

Every image slot on this demo currently renders `EditorialImage` placeholder
art (a generated gradient composition), not a blank box, so the site never
looks unfinished — but it's clearly placeholder art, not real photography.
The exact pack needed is below. Every filename maps directly to a `src`
field already reserved (but unset) in `harlow-realty.ts` and
`harlow-realty-properties.ts` — once delivered, installing this pack is a
content/image-wiring pass only, same as the Stone Ridge photo installs, not
a rebuild.

Target folder: `public/demos/real-estate/harlow-realty/`

**A practical note before the full list:** this pack is large (46 images)
because every one of the 12 listings has its own multi-photo gallery. If
that's more than you want to source right now, the architecture handles a
lighter pack fine — any property can ship with just its single card-thumbnail
photo (image #1 in each list below) and the gallery simply won't show
prev/next controls or thumbnails for that listing. The 4 featured listings
(marked below) are the ones most visible on the homepage, so a full gallery
matters most for those; the other 8 can reasonably ship with 1 photo each
if you'd rather trim the initial ask.

### Hero (1 image)

| Filename | Depicts | Orientation / Aspect | Ideal Dimensions | Placement |
|---|---|---|---|---|
| `harlow-hero.jpg` | Attractive two-story home exterior, blue sky, welcoming front porch — the "lead" image for the whole site | Landscape, ~16:9 | 2400×1350 min | Homepage hero, full-bleed background |

### Neighborhoods (6 images)

| Filename | Depicts | Orientation / Aspect | Ideal Dimensions | Placement |
|---|---|---|---|---|
| `harlow-neighborhood-wrenfield.jpg` | Tree-lined residential street, walkable feel | Landscape, 4:3 | 1600×1200 min | Neighborhoods grid card |
| `harlow-neighborhood-copper-hollow.jpg` | Homes on larger wooded lots | Landscape, 4:3 | 1600×1200 min | Neighborhoods grid card |
| `harlow-neighborhood-lakeside-commons.jpg` | Homes near water/a lake | Landscape, 4:3 | 1600×1200 min | Neighborhoods grid card |
| `harlow-neighborhood-old-mill-quarter.jpg` | Historic/converted mill-district buildings | Landscape, 4:3 | 1600×1200 min | Neighborhoods grid card |
| `harlow-neighborhood-birch-hill.jpg` | Established homes among mature trees | Landscape, 4:3 | 1600×1200 min | Neighborhoods grid card |
| `harlow-neighborhood-harbor-row.jpg` | Newer construction near a marina | Landscape, 4:3 | 1600×1200 min | Neighborhoods grid card |

### Team (3 images)

| Filename | Depicts | Orientation / Aspect | Ideal Dimensions | Placement |
|---|---|---|---|---|
| `harlow-team-dana-whitfield.jpg` | Professional headshot/portrait, Lead Agent | Square, 1:1 | 800×800 min | Team section, property-detail agent block |
| `harlow-team-marcus-ige.jpg` | Professional headshot/portrait, Buyer's Agent | Square, 1:1 | 800×800 min | Team section |
| `harlow-team-priya-anand.jpg` | Professional headshot/portrait, Listing Coordinator | Square, 1:1 | 800×800 min | Team section |

### Properties (36 images across 12 listings)

All property photos: landscape, 4:3, 1600×1200 minimum. Image #1 in each
row is the card/thumbnail photo (homepage, properties grid, neighborhood
links); the full set is that property's detail-page gallery, in order.

**★ = featured on the homepage — full gallery matters most for these four.**

| Property | Filenames | Depicts (in order) |
|---|---|---|
| ★ 482 Aster Lane (Wrenfield) | `property-482-aster-lane-01.jpg` / `-02.jpg` / `-03.jpg` | Front exterior · updated white kitchen · living room with hardwood floors |
| ★ 17 Cobblestone Way (Copper Hollow) | `property-17-cobblestone-way-01.jpg` / `-02.jpg` / `-03.jpg` | Front exterior on a large lot · finished lower-level family room · back deck over a wooded yard |
| ★ 9 Marina View Court (Harbor Row) | `property-9-marina-view-court-01.jpg` / `-02.jpg` / `-03.jpg` / `-04.jpg` | New-construction exterior near the marina · primary suite with water views · chef's kitchen with island · three-car garage/driveway |
| ★ 204 Mill Street, Unit 3 (Old Mill Quarter) | `property-204-mill-street-01.jpg` / `-02.jpg` / `-03.jpg` | Converted mill building exterior · interior with exposed brick/timber beams · open kitchen and living area |
| 56 Lakeside Drive (Lakeside Commons) | `property-56-lakeside-drive-01.jpg` / `-02.jpg` / `-03.jpg` | Lakeside exterior with private dock · screened porch over the lake · kitchen with lake-facing windows |
| 1120 Birch Hill Road (Birch Hill) | `property-1120-birch-hill-road-01.jpg` / `-02.jpg` / `-03.jpg` | Exterior on a wooded lot · renovated kitchen with stone counters · living room with stone fireplace |
| 33 Elm Court (Wrenfield) | `property-33-elm-court-01.jpg` / `-02.jpg` / `-03.jpg` | Townhouse row exterior · open living/dining area · primary bedroom with walk-in closet |
| 78 Copper Hollow Lane (Copper Hollow) | `property-78-copper-hollow-lane-01.jpg` / `-02.jpg` / `-03.jpg` | Single-family exterior · updated primary bathroom · covered back patio |
| 402 Harbor Row Place, Unit B (Harbor Row) | `property-402-harbor-row-place-01.jpg` / `-02.jpg` / `-03.jpg` | Condo building exterior near the marina · private balcony, partial water view · living room with large windows |
| 14-16 Mill Street (Old Mill Quarter) | `property-14-16-mill-street-01.jpg` / `-02.jpg` / `-03.jpg` | Two-unit property exterior · interior of one unit · shared backyard |
| 60 Birch Hill Court (Birch Hill) | `property-60-birch-hill-court-01.jpg` / `-02.jpg` / `-03.jpg` | Exterior with circular driveway · finished walkout basement/bonus room · three-season porch |
| 0 Lakeview Parcel (Lakeside Commons — land) | `property-0-lakeview-parcel-01.jpg` / `-02.jpg` | Wooded buildable lot · view toward the water from the parcel |

**Total: 46 images.** Send them with the exact filenames above (or as close
as possible — I'll match by name) and I'll install and wire them the same
way I did for Stone Ridge: extract, place in
`public/demos/real-estate/harlow-realty/`, set each `ImageRef.src`, clear
the Next.js image-optimization cache, rebuild, and run the same rendered-
placement visual QA before reporting back.

## Screenshots

Sending next: homepage (desktop/mobile), properties listing page
(desktop/mobile), a property detail page (desktop/mobile), the
neighborhoods and team sections, and the expanded home-value form.

Real Estate is not linked from the SHENOVA homepage. Barbers & Salons was
not started.
