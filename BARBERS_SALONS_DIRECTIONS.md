# SHENOVA Demo Library — Phase 5: Barbers & Salons
## Two Proposed Directions (no code written)

This demo needs to do two jobs at once: prove SHENOVA can build a strong grooming/beauty site, and become a base that personalizes quickly for a real barber, stylist, salon, or studio later — across a genuinely wide range of business types (barbershops, hair salons, grooming lounges, nail salons, lash/brow studios, extension specialists, small multi-service salons). Both directions below are built to satisfy the "flexible, not male-barber-specific or luxury-salon-specific" requirement, but they get there in different ways — Direction A stays deliberately neutral throughout, while Direction B commits to a distinct point of view that happens to still generalize well across service types (just not across every price tier or business personality).

---

## Direction A — "Rowan Studio"

**Broad, reusable, booking-first. The safe, adaptable base.**

### Brand concept

A modern grooming/beauty studio that could plausibly be a barbershop, a hair salon, or a small multi-service studio — the name and content are deliberately non-gendered and non-service-specific, so a real client's business (masculine, feminine, or fully mixed) drops in without the brand concept fighting them. The pitch is "premium but approachable": good photography and clean booking, not velvet-rope exclusivity.

### Visual identity & palette

Warm, confident, and neutral rather than soft or aggressive. Base surfaces in a warm ivory/oat (`#F5F0E8`) with a deep warm ink (`#231F1C`) for text and structure — close in spirit to a nice piece of stationery, not a stark white app. The single accent color is a deep wine/burgundy (`#6B2737`), used sparingly for CTAs, price highlights, and small structural marks — it reads confident and a little luxe without tipping into "masculine red" (Apex Auto's territory) or "feminine pink." A muted brass (`#8B6F47`) appears as a quiet secondary accent for dividers and small details, reinforcing the premium-but-approachable feel without competing with the wine accent.

This keeps Rowan Studio visually distinct from every other demo in the library: Ember Kitchen's warm amber/rust is lighter and more rustic, Apex Auto's black-and-red is cold and aggressive, Stone Ridge's olive-taupe is muted and neutral, Harlow's teal-and-gold is bright and civic. Wine-and-brass-on-ivory is its own register.

### Typography

Follows the pattern already established by Ember Kitchen, Apex Auto, and Stone Ridge: SHENOVA's shared Plus Jakarta Sans carries body copy everywhere, with a distinct display face swapped in for headlines only. For Rowan Studio that's a warm, slightly refined serif (in the spirit of a text serif like Freight or Tiempos — confident but not fussy) used for the hero headline, section headers, and stylist names. Serif headlines over a clean sans body is what makes this read "studio," not "barbershop flyer" or "beauty influencer page."

### Hero

Full-bleed photography (a great shot of the space or a finished cut/style) with the headline, a one-line description of the vibe, and — critically — the **Book Now** CTA visible without scrolling, plus a secondary "Call/Text" action for the mobile visitors coming straight from Instagram or Google Maps. No embedded search/filter widget here (unlike Harlow's real-estate hero) — booking-first means the hero's only job is to get someone into the booking flow or the phone, fast.

### Services & pricing

A flat, scannable list grouped by category (e.g., Hair, Beard, Color, Add-Ons — categories themselves are just content, so a nail salon swaps in Manicure/Pedicure/Enhancements without any structural change). Each service shows name, short description, duration, and price, with a per-service "Book" action so a visitor can jump straight from "I want a fade" to the booking flow already pre-filled. Pricing is shown as real numbers or clearly-labeled starting-at prices (never hidden behind "contact for pricing," which undercuts the clarity goal) — but every price is fictional demo content, never implied to be a real business's current pricing.

### Booking UX

A multi-step demo flow, honest at every stage about being a demo: pick a service → optionally pick a stylist → pick a date/time from a plausible (fictional, clearly generated) set of open slots → enter name and contact info → confirm. The confirmation screen states plainly that nothing was actually booked and that a real Rowan Studio site would connect this to an actual booking system or calendar — same honesty pattern as Harlow's Request a Showing and every other demo's forms. Service and stylist selection carry forward as context into later steps (mirroring the automotive inquiry and real-estate showing-request patterns already established), so the flow never feels like starting over.

### Team / stylist presentation

A grid of team cards — photo, name, role/specialty (e.g., "Master Barber," "Colorist," "Lash Artist"), and a short bio — architected to look right whether it holds one solo operator or a dozen-person team (same scalable pattern as Harlow's 1–3 agent team section). Each card has its own "Book with [Name]" action feeding into the booking flow with that stylist pre-selected. No fabricated ratings, follower counts, or awards anywhere near these cards.

### Gallery

A real photography-led section: cuts/styles, interior/atmosphere shots, and detail shots (tools, product, texture) in a clean grid, expandable to a lightbox. This is the section most dependent on real photography existing — same as every other demo, it launches on placeholder `EditorialImage` art if no photography is ready yet, with an exact image-pack list delivered afterward.

### Hours / location

A straightforward block: address, a "get directions" link, hours by day (today's hours visually emphasized, e.g. "Open until 7pm"), and the same honest, non-interactive location graphic pattern used in Harlow ("illustrative, not a live map") unless a real embed is wanted later. Social links (Instagram, TikTok, etc.) sit near this block, since that's genuinely where a lot of this traffic originates.

### Mobile experience

This is the demo where mobile isn't just "first-class," it's arguably the primary surface, given the stated Instagram/TikTok/Maps/Yelp traffic sources. A slim sticky bottom bar (Call + Book Now, mirroring Harlow's `MobileActionBar` pattern) stays visible through the whole scroll. Services collapse into an accordion-by-category. The gallery becomes a swipeable strip. The booking flow becomes a single-column step-by-step wizard with large tap targets throughout — no dense forms, no hover-dependent interactions anywhere.

### Homepage flow

Nav → Hero (photo + Book Now) → Services & Pricing → Booking CTA band → Team → Gallery → Why Choose Us / The Experience → Hours & Location → Contact → Social → Footer.

### Reusability

Everything client-specific — name, logo, colors, phone, email, socials, hours, address, service categories, services, prices, durations, team members, gallery images, booking copy — lives in one typed content object plus a separate services array and a separate team array (same separation-of-concerns already proven in Apex Auto's vehicle inventory, Stone Ridge's projects, and Harlow's property listings). A solo barber and a 12-person salon both fit this architecture without any structural changes — only content changes.

---

## Direction B — "Vale Studio"

**Minimalist, high-end appointment studio. A genuinely different execution.**

### Brand concept

A quiet-luxury appointment studio — the kind of place that feels curated rather than busy, where the website's restraint is itself a signal of quality. This isn't "barbershop" energy at all; it reads more like a small atelier that happens to do hair, lashes, brows, or extensions. It's a legitimately different product from Direction A, not a recolor: the whole information architecture is calmer and more editorial, with far more white space and far fewer visual flourishes.

### Visual identity & palette

Almost monochrome. A warm off-white (`#F8F6F3`) base, near-black ink (`#141210`) for type, and exactly one muted accent — a soft sage-stone (`#8A8A7E`) — used only for the rare small detail (a divider, a subtle button hover). No wine, no brass, no bright color anywhere. The restraint is the point: color would read as "trying too hard" for this brand.

### Typography

Deliberately breaks from the "serif headline + sans body" pattern the rest of the library (including Direction A) uses — like Harlow's single-font-family choice for its own reasons, Vale Studio uses one elegant humanist sans (in the spirit of a refined grotesque like Neue Montreal) for both headlines and body, differentiated only by weight and letter-spacing. Wide letter-spacing on small caps labels ("SERVICES," "THE STUDIO") does a lot of the "editorial" work that a display serif would otherwise carry.

### Hero

Not photography-first in the loud sense — a single large, quiet, well-composed image (a hand mid-cut, a detail shot, soft studio light) with generous negative space, a short, confident headline, and one CTA: "Book an Appointment." No secondary call/text button competing for attention here — the brand voice is "appointment only," so the single CTA reinforces that. (A phone number still exists, just tucked into the footer/contact section rather than pushed at the hero.)

### Services & pricing

Presented as an edited list, not a dense menu — fewer categories shown at once, generous line spacing, prices right-aligned in a quiet numeral style. This works well for a studio with a genuinely curated service list (a lash studio, a color specialist, a small extensions studio) but would feel thin or pretentious for a full-service barbershop with fifteen services — a real constraint on this direction's reusability, discussed below.

### Booking UX

Same honest-demo mechanics as Direction A (service → stylist if relevant → date/time → contact → confirmation that plainly states nothing was actually booked) but presented as a single elegant full-screen flow rather than a card-based wizard — one question at a time, generous whitespace, minimal chrome. It feels more like an intake form for a private studio than a scheduling app, which fits the brand but is a slightly slower path to "book" for a visitor who just wants a fast appointment — a real trade-off against Direction A's faster, denser flow.

### Team / stylist presentation

Fewer, larger cards — this direction assumes a small team (solo to maybe 4) and would need real rework to gracefully hold a dozen-person staff list without breaking its own "curated" feel. Each card is closer to an editorial portrait: large photo, name, one-line specialty, no bio paragraph. Intentionally says less, not more.

### Gallery

A true editorial gallery — large images, asymmetric grid, slow-feeling scroll, closer to a lookbook than a portfolio wall. Extremely dependent on genuinely excellent photography; mediocre photos would hurt this direction far more than they'd hurt Direction A, since the whole brand promise here is visual restraint plus visual quality.

### Hours / location

Minimal by design — hours and address in quiet type, no bright "open now" badge (that reads as busy/commercial, which fights the brand). Same honest non-interactive location treatment as Direction A, styled down.

### Mobile experience

Still fully responsive and still gets a persistent way to book/call, but even the sticky mobile action bar is restrained — a single thin "Book an Appointment" bar rather than a two-button Call+Book split, to preserve the "one clear action" philosophy all the way down to mobile.

### Homepage flow

Nav → Hero (quiet image + single CTA) → The Studio (short brand statement) → Services → Team → Gallery → Hours & Location → Book a moment (final CTA) → Footer. Notably lighter than Direction A — no separate "Why Choose Us" band; the whole page's restraint carries that message implicitly instead.

### Reusability

Same typed-content architecture underneath (name, logo, colors, phone, hours, services, team, gallery all swappable in one place) — but the *design itself* narrows who it fits well. It's an excellent base for a solo stylist, a lash/brow studio, a small extensions specialist, or a boutique salon that wants to feel exclusive. It's a poor base for a busy neighborhood barbershop, a walk-in-friendly shop, or any business whose real value proposition is speed, affordability, or a big team — the minimalism would actively work against those businesses' actual pitch.

---

## Comparison

| | Direction A — Rowan Studio | Direction B — Vale Studio |
|---|---|---|
| Feels right for | Barbershops, salons, grooming lounges, multi-service studios, solo-to-large teams | Boutique/solo studios, lash & brow, extensions, small curated salons |
| Booking speed | Fast, dense, card-based | Slower, one-question-at-a-time, elegant |
| Team scale | Solo through large team, gracefully | Solo through ~4, breaks down beyond that |
| Services shown | Full menu, grouped, scannable | Edited/curated list, fewer at once |
| Risk if photography is mediocre | Low — content and layout carry it | High — the whole brand promise is visual restraint + quality |
| Gender/vibe neutrality | Deliberately neutral throughout | Skews upscale/editorial; not "masculine" or "feminine" but definitely "quiet luxury" |

## Recommendation

**Build Direction A ("Rowan Studio") as SHENOVA's first reusable Barbers & Salons base.**

The brief is explicit that this needs to flex across barbershops, hair salons, grooming lounges, nail salons, lash/brow studios, extension specialists, and small multi-service salons — solo operators through larger teams — without reading as too male-barber-specific or too luxury-salon-specific. Direction A is built for exactly that range: its neutral warm palette doesn't code masculine or feminine, its team section scales cleanly from one chair to a dozen, its services list handles a short menu or a long one equally well, and its booking flow is fast enough to suit a walk-in-friendly shop while still feeling premium enough for a higher-end salon. Direction B is a genuinely strong concept, but its reusability is real-constrained by design — a full-service barbershop or a large team would need meaningful rework to fit it, which works against the "quick to personalize for many future clients" half of the brief's stated goal.

That said, Vale Studio isn't wasted work as a *concept* — it's a legitimate second Barbers & Salons direction worth offering later specifically for boutique, solo, or curated-service clients (lash studios, extension specialists, high-end colorists), the same way Real Estate's Direction B stays on the shelf for a future luxury/boutique brokerage client. It just shouldn't be the first and only base, for the same reasoning that shaped the Real Estate decision: broadest honest reusability wins the first slot; the narrower, higher-risk-higher-reward direction is a strong second offering once the library has room for it.

---

Stopping here for your decision. No code has been written. The SHENOVA homepage, Ember Kitchen, Apex Auto, Stone Ridge, Harlow Realty, `/start`, and the backend/email system are all untouched. E-commerce has not been started.
