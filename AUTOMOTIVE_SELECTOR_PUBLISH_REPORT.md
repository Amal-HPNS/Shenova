# Summit Auto Care Published + Automotive Demo Selector — Report

**Status: Complete. Summit Auto Care is now live and reachable from the SHENOVA homepage. Stopping here for review.**

---

## 1. Final route architecture

```
/examples/automotive                              → Automotive category selector (NEW)
/examples/automotive/dealership                    → Apex Auto (MOVED from /examples/automotive)
/examples/automotive/dealership/inventory           → Apex Auto inventory list (MOVED)
/examples/automotive/dealership/inventory/[slug]     → Apex Auto vehicle detail, 12 vehicles (MOVED)
/examples/automotive-services                        → Summit Auto Care (UNCHANGED — already existed)
/examples/automotive-services/services               → Summit services page (UNCHANGED)
/examples/automotive-services/work                   → Summit work gallery (UNCHANGED)
/examples/automotive-services/work/[slug]            → Summit job detail, 9 jobs (UNCHANGED)
```

Old deep links preserved via permanent redirects (`next.config.ts`):
```
/examples/automotive/inventory            → /examples/automotive/dealership/inventory
/examples/automotive/inventory/:slug      → /examples/automotive/dealership/inventory/:slug
```

## 2. Why this architecture

This is exactly the structure your brief suggested as the clean option, and I confirmed it was achievable without any risky restructuring. The reasoning:

- `/examples/automotive` becoming the selector (rather than staying as Apex Auto) lets the existing homepage link — `Auto & Dealerships → /examples/automotive` — keep working with **zero changes to the homepage**. The category link now naturally leads to a choice instead of assuming one demo speaks for the whole industry.
- Apex Auto moves one level deeper, to `/examples/automotive/dealership`, which reads clearly as "the dealership path" and keeps its own inventory/vehicle-detail sub-routes nested underneath it exactly as before — nothing about Apex Auto's internal route shape changed, it just gained one path segment.
- Summit Auto Care needed no route change at all — `/examples/automotive-services` was already correct and already sibling-shaped to the dealership path, so this cleanly avoids any need to touch Summit's routing.
- Permanent (308) redirects cover the one real compatibility risk — a bookmarked or previously-shared link straight into Apex's inventory or a specific vehicle page. Those now forward transparently to the new location. I did not add a redirect for the bare `/examples/automotive` path itself, since showing the selector there is the intended new behavior, not a broken link.

## 3. Files created

- `src/app/examples/automotive/page.tsx` — the automotive selector page (new route, replacing the file that used to be Apex Auto's homepage at that path).

## 4. Files modified

**Route move** (content unchanged, only relocated):
- `src/app/examples/automotive/layout.tsx` → `src/app/examples/automotive/dealership/layout.tsx`
- `src/app/examples/automotive/page.tsx` (old Apex homepage) → `src/app/examples/automotive/dealership/page.tsx`
- `src/app/examples/automotive/apex-auto-fonts.css` → `src/app/examples/automotive/dealership/apex-auto-fonts.css`
- `src/app/examples/automotive/inventory/page.tsx` → `src/app/examples/automotive/dealership/inventory/page.tsx`
- `src/app/examples/automotive/inventory/[slug]/page.tsx` → `src/app/examples/automotive/dealership/inventory/[slug]/page.tsx`

**Internal route-string updates** (updating hardcoded `/examples/automotive/...` paths to their new `/examples/automotive/dealership/...` location — content and behavior otherwise untouched):
- `src/content/demos/apex-auto.ts` — nav links, primary CTAs, "View All Inventory" link
- `src/content/demos/apex-auto-inventory.ts` — one doc comment
- `src/content/demos/dealership-demo-types.ts` — one doc comment
- `src/components/demos/automotive/automotive-nav.tsx` — wordmark/logo link
- `src/components/demos/automotive/quick-inventory-search.tsx` — search redirect target
- `src/components/demos/automotive/inventory-browser.tsx` — filter-state URL sync target
- `src/components/demos/automotive/vehicle-card.tsx` — vehicle detail link
- `src/app/examples/automotive/dealership/inventory/[slug]/page.tsx` (moved file) — "Back to Inventory" link, "Get Pre-Approved" anchor

**Other**:
- `src/components/portfolio.tsx` — Apex Auto's portfolio card now links directly to `/examples/automotive/dealership` instead of `/examples/automotive`, so it still bypasses the selector as instructed
- `next.config.ts` — added the two permanent redirects described above

**Not touched**: `src/components/what-we-build.tsx` needed no change — its `Auto & Dealerships` row already pointed at `/examples/automotive`, which now correctly resolves to the selector automatically.

## 5. What "Auto & Dealerships" now links to

The homepage's `02 Auto & Dealerships` row is unchanged — same label, same `href="/examples/automotive"`. That URL now shows the new selector page instead of Apex Auto directly.

## 6. Where Apex Auto now lives

`/examples/automotive/dealership` (homepage, inventory, and all 12 vehicle detail pages nested underneath it exactly as before).

## 7. Old Apex URL compatibility

- `/examples/automotive/inventory` and `/examples/automotive/inventory/:slug` now issue a 308 permanent redirect to their new location — verified working for both the list and a specific vehicle detail page.
- `/examples/automotive` itself is not redirected — it intentionally now shows the selector, per the brief's own suggested architecture. It's not a broken link; it resolves to a real, useful page.

## 8. Where Summit Auto Care lives

Unchanged: `/examples/automotive-services` (and its `/services`, `/work`, `/work/[slug]` sub-routes). No route or file changes were needed here at all.

## 9. What the Apex portfolio card links to

Directly to `/examples/automotive/dealership` — verified by clicking it from the homepage's Portfolio section; it goes straight to Apex Auto and never passes through the selector.

## 10. Desktop / mobile / keyboard QA

All of the following were tested directly against a fresh production build and passed:

- **Desktop click**: Homepage → Auto & Dealerships → selector; selector → Dealership card → Apex Auto; selector → Auto Service & Repair card → Summit Auto Care.
- **Keyboard navigation**: Tab reaches the Apex Auto card as a real focusable link; Enter activates it and navigates correctly.
- **Focus-visible states**: Selector cards carry a visible focus ring (`focus-visible:ring-2`), consistent with the rest of the SHENOVA site's link styling.
- **Mobile tap**: Verified with a touch-enabled mobile viewport tapping the Summit Auto Care card — navigates correctly.
- **Browser back behavior**: Selector → Apex Auto → back button correctly returns to the selector.
- **No nested interactive elements**: Confirmed programmatically — zero `<a>`/`<button>` elements nested inside either selector card; each card is a single `<Link>` wrapping static content, matching the pattern already used by the site's Portfolio cards.
- **No broken routes**: Every new/moved automotive route returns 200; both redirects return 308 to the correct destination.
- **No console errors**: Zero console errors and zero page errors across a full sweep of the selector, Apex Auto (home + inventory + a vehicle detail page), and Summit Auto Care, at desktop/tablet/mobile breakpoints.
- **Other industry demos regression-tested**: Restaurants → Ember Kitchen, Contractors → Stone Ridge, Real Estate → Harlow Realty, and Barbers & Salons → Rowan Studio all still navigate correctly and were unaffected by this change.
- **Demo back-paths / no navigation loops**: Both Apex Auto's and Summit Auto Care's SHENOVA demo badges still link straight to the SHENOVA homepage (`/`), exactly as every other demo does — neither routes back through the selector, so there's no loop.

## 11. Lint result

`npm run lint` — clean, zero errors or warnings.

## 12. TypeScript result

`npx tsc --noEmit` — clean, zero errors (a clean rebuild was required first, since moving route files leaves Next's generated route-type validator pointing at stale paths until the next build regenerates it — expected and resolved by running `npm run build`).

## 13. Build result

`npm run build` — succeeded. All 65 routes generated correctly, including the new selector, the relocated Apex Auto + its 12 static vehicle pages, and Summit Auto Care's 9 static job pages.

## 14. Anything worth knowing about

Nothing outstanding. One thing worth flagging just for transparency: while QA'ing the image-heavy pages I hit a known Playwright quirk where its `networkidle` wait can hang indefinitely on a request the browser actually served from cache (a tooling artifact, not a site bug — confirmed the same image URL returned instantly via a direct request throughout). I worked around it by waiting on the `load` event plus a fixed settle delay instead, and the resulting sweep came back completely clean (zero broken images, zero console errors) once that was in place.

Summit Auto Care is now live and reachable site-wide exactly as requested — from the homepage through the new selector, and it keeps its own SHENOVA demo badge and back-to-home path like every other demo.

---

### Summary

- New automotive category selector at `/examples/automotive`, offering a clean choice between Apex Auto (Dealership) and Summit Auto Care (Auto Service & Repair).
- Apex Auto relocated to `/examples/automotive/dealership` with old inventory/vehicle-detail URLs preserved via permanent redirects — nothing about Apex Auto's design or functionality changed.
- Summit Auto Care is now live and linked from the SHENOVA homepage for the first time, with no route changes of its own.
- Homepage's `02 Auto & Dealerships` row required no changes. Portfolio's Apex Auto card still links directly to Apex Auto, not the selector.
- Lint, TypeScript, and build all pass clean. Full desktop/mobile/keyboard QA passed, zero broken routes, zero console errors, and every other existing demo verified unaffected.
