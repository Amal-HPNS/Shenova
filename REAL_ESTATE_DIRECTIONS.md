# Real Estate Demo — Two Directions (Proposal, Not Built)

Nothing below is built yet. This is the design proposal you asked for, covering two
substantially different real-estate directions for SHENOVA's fourth industry demo.
Homepage, Ember Kitchen, Apex Auto, Stone Ridge, `/start`, and the backend/email
system are all untouched — this turn is proposal only.

Both directions use the same honest-demo rules already established: fictional
brand, fictional agent/team, fictional listings with clearly-demo addresses/specs,
no invented awards/production numbers/"Top 1%" claims/review counts/years of
experience/brokerage affiliations, no implied live MLS/IDX feed, and the same
"nothing was actually submitted" pattern used in Ember Kitchen's reservation form,
Apex Auto's trade-in/finance forms, and Stone Ridge's quote form.

---

## Direction A — "Harlow Realty Group": Broad, Reusable Residential

### Brand concept
A small, professional residential team — not a solo agent, not a mega-brokerage.
"Harlow Realty Group" reads as a real, established local team without leaning
luxury or corporate. This is the deliberate middle of the market: the direction
built to be relabeled fastest for the widest range of future clients (solo agents,
small brokerages, buyer's-agent-only businesses, general residential teams).

### Visual style
Clean, light, confident — closer to Stone Ridge's trust-first clarity than to
Ember Kitchen's editorial warmth or Apex Auto's dark showroom energy. Property
photography is always the hero; chrome around it stays quiet. Generous white
space, soft-edged cards, real shadows rather than heavy borders, rounded-lg
corners (not the sharper edges of a luxury-editorial system). The overall feel:
"a team that will return your call and knows the neighborhood," not "an
aspirational lifestyle brand."

### Palette
- Background `#FFFFFF`, section-alt `#F6F5F2` (warm off-white, not cool gray)
- Ink `#1E2321`, ink-muted `#5C655F`
- Border `#E2E0D8`
- Primary accent — deep teal-green `#1F5A4E` (distinct from Stone Ridge's
  olive-taupe and Apex Auto's red; reads trustworthy/grounded without being
  another navy-blue like SHENOVA itself)
- Secondary accent — warm gold `#C99A44`, used sparingly for price emphasis and
  small badges (sold/pending/new)

This keeps five real-estate-adjacent palettes across the whole demo library
(Ember Kitchen's warm terracotta, Apex Auto's black/red, Stone Ridge's
olive-taupe, and this teal/gold) all visibly distinct from each other and from
SHENOVA's own navy/blue/orange.

### Typography
A humanist sans for everything — headings and body both — rather than a serif
display pairing. Something like Inter or Sora at a slightly heavier weight for
headings. Real estate copy is dense (specs, addresses, disclaimers); a single
clean sans keeps listing cards and detail pages scannable at a glance, which
matters more here than typographic personality.

### Hero
Full-width property photo (or a soft 3-photo collage) behind a search bar that's
visually part of the hero, not a separate section below it — "type a city/zip,
pick min beds/baths/price, hit Search" sitting directly over the image. Headline
is short and outcome-focused ("Find your next home in [Service Area]" — the
region name is a config value), with the search bar as the real focal point
rather than big display type. This is the single biggest structural difference
from Ember Kitchen/Apex Auto/Stone Ridge, whose heroes are headline-led — here
the hero's job is literally to start the core task.

### Listing/search UX
A persistent filter bar (location/area, price range, beds, baths, property type)
above a responsive grid, with a results count and sort control (price, newest,
beds). Filtering is client-side against the static demo dataset — same honest
pattern as Apex Auto's inventory browser (`InventoryBrowser` → equivalent
`ListingsBrowser`), no fake "connecting to MLS" loading state. A map toggle is
worth including as a *visual* list/map switcher, but the map itself should be a
simple static/illustrative area treatment rather than a real embedded map
service, to avoid implying real geocoded MLS data.

### Listing cards
Photo-forward (4:3), price large and bold top-left of the info block, status
badge (For Sale / Pending / Sold — all clearly demo) top-left of the photo,
beds/baths/sqft as a compact icon row, address + neighborhood name, single
"View Details" affordance on the whole card (same whole-card-clickable pattern
as Apex Auto's `VehicleCard` and Stone Ridge's `ProjectCard`).

### Property detail
Large gallery up top (reuse-ready as a lightbox/carousel, same interaction
family as Stone Ridge's project gallery), price + address + core specs directly
below, a clean description block, a features list (grouped: interior/exterior/
utilities), a "Request a Showing" form docked either inline or as a sticky
sidebar card on desktop, map/location treatment as a simple styled area graphic
(neighborhood name + service-area context, not a real pinpointed map), and a
"Similar Listings" strip driven off shared property-type/price-band from the
same static dataset.

### Buyer/seller conversion
Two clearly separate, equally weighted CTAs threaded through the homepage and
nav: "Looking to Buy" and "Thinking of Selling" — each routing to its own short
page/section rather than one generic "Contact" catch-all. The seller path is
where "What's My Home Worth?" lives, framed explicitly as a request flow ("Tell
us about your home and we'll follow up with a market analysis" — not an
automated instant-value tool, matching the honesty requirement).

### Agent/team presentation
A team-first "About" section: 2–3 fictional agent profiles (name, role, a short
non-quantified bio — no invented years/deals/awards) plus a short "how we work"
paragraph. Built so a solo-agent client can delete two cards and keep the
section working, or a larger team can add more — the layout shouldn't visually
break at 1, 2, or 4 profiles.

### Neighborhoods / service area
A simple grid of 4–6 "areas we serve" cards (name, one-line character
description, photo), each linking to a filtered listings view for that area.
No fabricated stats (school ratings, walk scores, median prices) — just
honest, qualitative local-flavor copy, which is also the safest content to
swap when reused for a different city.

### Mobile
Search bar collapses to a single "Search" button opening a full-screen filter
sheet (not a cramped inline bar). Listing cards go single-column, full-bleed
photo. Property detail gallery becomes a swipeable full-width carousel. A
sticky bottom bar carries Call + Request Showing (same mobile action-bar
pattern as Stone Ridge's Call/Get-a-Quote bar). Spec row (price/beds/baths)
stays visible near the top of the detail page rather than requiring a scroll
past the gallery to find the price.

### Homepage flow
Nav → Hero w/ embedded search → Featured Listings → Buyer CTA band → Seller CTA
band ("What's My Home Worth?") → Neighborhoods/Service Areas → Agent/Team →
Why Work With Us → Contact CTA → Footer.

### Reusability
This is the direction built to be relabeled in under an hour: swap team name,
palette (two CSS variables), logo, phone/email, service-area names, and the
listings dataset, and the whole thing reads as a different local team. Nothing
in the layout assumes "boutique/solo" or "luxury" — it scales down to one agent
by hiding team cards and scales up by adding them.

---

## Direction B — "Rowan & Vale": Editorial, Architecture-First, Cinematic

### Brand concept
A small, design-conscious boutique brand — the kind of real-estate identity
built around *how a home is shown*, not around volume or a big team roster.
"Rowan & Vale" reads as a studio, not a franchise: 1–2 people, strong point of
view, positioned for higher-end residential and architecturally distinctive
listings without hard-committing to "ultra-luxury" language (no "Top 1%,"
no invented sales-volume numbers — the *presentation* signals quality, the copy
stays honest and restrained, which is itself part of what makes this direction
credible rather than gimmicky).

### Visual style
Full-bleed, magazine-style photography with generous negative space and a
noticeably darker, more cinematic frame than Direction A — closer in spirit to
Apex Auto's dark showroom mood but slower and quieter rather than high-energy.
Thin hairline rules instead of boxed cards where possible, sharp corners
instead of rounded, and long vertical photo crops used deliberately (portrait
orientation for architectural detail shots) rather than the uniform 4:3 grid of
Direction A. This is the "substantially different, not just recolored" version:
different grid rhythm, different type pairing, different photo treatment, not
just a dark palette swapped onto Direction A's layout.

### Palette
- Background near-black `#0F0F0E`, surface `#171615`
- Ink `#F5F3EE` (warm off-white, not pure white — avoids feeling clinical)
- Ink-muted `#A8A29A`
- Border `#2A2725`
- Accent — a single restrained warm brass/bronze `#B08D57`, used only for
  price, one CTA per view, and thin rule accents — never as a background fill
- A rare "paper" light mode strip reserved specifically for the property
  description/features block on detail pages (`#F5F3EE` bg, near-black text) —
  the one deliberate light/dark contrast moment in the whole site, used to make
  the factual/spec content easy to read without breaking the cinematic frame
  everywhere else

### Typography
A serif display face for headlines and section titles (something like Fraunces
or a similar high-contrast editorial serif — distinct from Ember Kitchen's use
of Fraunces by pairing it with a different, more neutral sans for body/UI, e.g.
a grotesk like Inter or Archivo at a light weight) — the serif carries the
"editorial" identity, the sans keeps specs/forms/nav legible. Wide letter-spaced
all-caps labels (ADDRESS, PRICE, DETAILS) in small sizes, a device already
established in Stone Ridge's eyebrow labels but pushed further here as a real
structural/typographic device throughout, not just a section eyebrow.

### Hero
No search bar in the hero at all — a single full-bleed cinematic photo (or a
slow, subtle crossfade between 2–3), a short serif line ("Homes worth the
story behind them" — placeholder, easily swapped), and one quiet CTA ("View
Current Listings"). Search is one scroll away, presented as its own considered
moment rather than crammed into the hero. This is a deliberate, real UX
trade-off versus Direction A and should be named as one: slower path to
"browse," stronger first impression — the right trade for a brand where the
photography *is* the pitch.

### Listing/search UX
A quieter filter treatment — a single-line, unobtrusive filter strip (price
band, beds, area) rather than a boxed filter panel — sitting above a listings
layout that breaks from the uniform grid: a featured/hero listing spans full
width or two columns at the top of the page, remaining listings fall into an
editorial mixed grid (some full-width, some half, alternating), evoking a
magazine's property spread rather than an inventory table. Sort/filter
functionality is identical under the hood to Direction A (same honest
client-side filtering, no fake MLS connection) — only the presentation differs.

### Listing cards
Portrait-oriented photo dominates, price and address set in the serif/label
type system directly on or just below the image with minimal chrome, no boxed
background, no visible "card" border in the desktop grid — separation comes
from spacing and the hairline rule system instead. Status (for sale/pending)
is a small label, not a bright badge — quieter than Direction A on purpose.

### Property detail
Full-bleed hero gallery image immediately under a minimal nav, then a
two-column layout: photography column (larger, scroll-driven gallery with
portrait crops mixed in) alongside a persistent spec/description column set on
the one "paper" light panel described above. Features presented as short
editorial prose plus a compact spec list, not a long bulleted wall. "Similar
Listings" becomes "More From the Collection" — same underlying data-matching
logic as Direction A, different voice. Request-showing CTA is one clear button
near the spec block, not a large embedded form competing with the photography
— clicking it reveals the (honest, non-submitting) request form.

### Buyer/seller conversion
Softer, more narrative CTA language than Direction A's direct "Looking to
Buy / Thinking of Selling" — e.g., "Represented Buyers" / "Represented
Sellers" as two short editorial sections rather than bold banner CTAs, each
still resolving to the same underlying forms. "What's My Home Worth?" still
exists but is framed as "Considering Selling? Start the Conversation" —
same honest request-only behavior, warmer/less tool-like voice, consistent
with the brand's overall quieter register.

### Agent/team presentation
Built around one to two people, presented with real editorial weight — a
larger portrait, a longer-form bio paragraph — rather than Direction A's
compact multi-card team grid. Structurally this is harder to scale to a
6-person team without redesigning the section, which is the honest trade-off
of this direction (see Reusability below).

### Neighborhoods / service area
Presented as a short curated essay-plus-photography section per area (2–3
areas, not 6) — "Where We Work," each with a mood photo and a short paragraph
— rather than Direction A's card grid. Intentionally smaller in scope; this
direction is built for a brand working a tighter, more specific patch, not a
wide multi-area team.

### Mobile
Photography-first stacking: full-bleed images, generous vertical rhythm, spec
info compresses into a slide-up sheet rather than staying inline (keeps the
cinematic photo unobstructed). Sticky bottom bar still carries Call/Text +
Request Showing, styled quieter (thin bronze-on-dark rather than a solid
filled bar) to match the rest of the system. Filter strip becomes a
full-screen takeover on tap, same as Direction A, just restyled.

### Homepage flow
Minimal nav → Full-bleed hero (no embedded search) → Featured/current listings
(editorial mixed grid) → Represented Buyers → Represented Sellers /
"Start the Conversation" → Where We Work → Agent(s) → quiet Contact CTA →
Footer.

### Reusability
Real, but narrower than Direction A. Palette/logo/copy/listings swap the same
way, but the layout itself carries assumptions — solo/duo agent voice, a small
number of service areas, portrait-heavy photography, a magazine mixed-grid
that looks intentionally sparse with only a handful of listings. It would need
real rework (not just relabeling) to comfortably fit a 6-agent team or a
"we cover the whole metro" brokerage. It's the stronger direction specifically
for luxury/boutique/architecturally-distinctive positioning and a weaker fit
as SHENOVA's *general-purpose* real-estate template.

---

## Comparison

**Reusability across the client range you listed** (individual agents, small
brokerages, teams, luxury, residential, buyer/seller-focused, property-mgmt-
adjacent) is where these two directions diverge most. Direction A's layout
makes no assumption about team size, price tier, or how many service areas
exist — every section (team grid, neighborhood grid, listing grid) degrades or
scales cleanly from 1 to many. Direction B's strength — a tight, editorial,
photography-led identity for one or two agents working a specific patch — is
also its reusability ceiling: it's a genuinely worse fit the moment a future
client is a 5-agent general residential team, because the whole point of the
direction is scarcity and curation, not breadth.

**Distinctiveness inside the demo library** favors B: SHENOVA already has one
light/airy, trust-first, photo-grid-on-white identity in Stone Ridge. Direction
A is unmistakably real-estate rather than a re-skin of Stone Ridge, but it sits
in a similar register (light background, card grids, teal instead of
olive-taupe). Direction B is the one that visibly proves SHENOVA can do
something moody/cinematic/editorial the way Apex Auto proved "dark and bold" —
except architecture/interiors photography carries a slower, more art-directed
mood than a dealership showroom, so it wouldn't just feel like "Apex Auto with
houses."

**Effort/risk to build well** favors A: it needs a strong, honest, competent
listings-browsing experience, which is a well-understood pattern (closest to
what already exists in Apex Auto's inventory browser — same underlying
filtering logic, different fields). B needs that same underlying logic *plus*
it lives or dies on photography quality and editorial layout discipline in a
way A doesn't — a magazine mixed-grid with mediocre placeholder photography
reads as broken/unfinished far more than A's uniform card grid does, so B
carries more real execution risk, especially before final photography exists.

**Sales-pitch value to a prospective SHENOVA client** — the goal stated at the
top ("show agents, brokers, and small teams what SHENOVA can build," "become a
reusable foundation") — is better served by A for the *majority* of realistic
future clients, since most individual agents and small teams want exactly what
A offers: a fast, credible, easy-to-browse listings site. B is a stronger demo
specifically for winning a luxury/boutique client, but that's a narrower slice
of SHENOVA's stated target range.

## Recommendation

**Build Direction A ("Harlow Realty Group") as SHENOVA's first reusable Real
Estate base.**

Reasoning: the brief's stated goal is explicitly dual — prove capability *and*
build a foundation that personalizes quickly across the full range of future
real-estate clients, from solo agents to small brokerages to buyer/seller-
focused businesses. Direction A is the one built to satisfy both without
compromise: nothing about its layout assumes a specific team size, price tier,
or number of service areas, so it's the direction that stays honestly reusable
rather than needing real rework for most future clients. It also parallels the
demo library's existing pattern well — Stone Ridge proved SHENOVA can build a
light, trust-first, conversion-focused local-service site; Direction A proves
the same discipline applied to a browse/search-heavy, listings-driven
experience, which is a meaningfully different UX problem (filtering, listing
grids, detail pages, map/location treatment) even though the palette register
is in a similar family.

Direction B is genuinely good and worth keeping on the shelf — it's the
right answer the day a specific luxury/boutique or highly personal-brand
client is the target, and it's a legitimate second real-estate direction to
offer later (the same way SHENOVA might eventually offer more than one
restaurant or automotive template). But it shouldn't be the *first* and only
real-estate base, because its editorial/curated identity is structurally the
weakest fit for the broadest slice of SHENOVA's stated target range, and it
carries meaningfully more execution risk before final photography exists.

If you'd rather lead with B for a stronger "wow" demo and build A second, that
is a defensible call too — flagging the trade-off rather than deciding it for
you. Recommendation stands at A-first unless you say otherwise.

---

Stopping here for your decision. No code has been written. Homepage, Ember
Kitchen, Apex Auto, Stone Ridge, `/start`, and the backend/email system are
all untouched. Barbers & Salons has not been started.
