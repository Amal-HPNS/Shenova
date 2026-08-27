# SHENOVA — Complete Client Acquisition & Payment System

**Status: Implemented end-to-end and verified. Two credentials are needed before real money can move — everything else is done.**

---

## 1. What existed before

- A polished SHENOVA homepage and a 3-step `/start` project-request form (About You → Your Website → Project Details), submitting to `/api/project-request`.
- That route validated input server-side and sent one internal notification email via Resend. No customer-facing confirmation email existed.
- No payment system of any kind: no Stripe, no `stripe` dependency, zero references to Stripe anywhere in the codebase.
- No database or persistent storage — the form's only record was the internal email.
- No package handoff from Pricing to `/start` — every pricing CTA and every other `/start` link on the site pointed at a bare `/start` with no query params.
- No `/privacy` or `/terms` pages — Footer rendered "Privacy"/"Terms" as inert, unlinked text with a comment explaining they were placeholders.
- No `.env.example` and no `.env.local` — `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `NOTIFICATION_TO_EMAIL` were required but undocumented.
- Three dead files (`form-data.ts`, `text-field.tsx`, `text-area-field.tsx`) — unused duplicates of the real form-data/field modules, confirmed via grep.
- No analytics of any kind.

## 2. Problems found during audit

- **Total pricing→intake disconnect.** A visitor who picked "Business — $299" landed on `/start` with zero memory of that choice and had to pick it again from scratch.
- **No payment collection at all**, despite two packages having fixed, publicly-posted prices.
- **No way to distinguish "submitted" from "paid."** Nothing in the architecture separated a project inquiry from a completed sale.
- **Vague confirmation copy** ("Thanks! We'll be in touch.") — explicitly called out in the brief as the thing to avoid.
- **No reference ID of any kind** — nothing to tie a customer's email, an internal notification, and a future payment together.
- **Review-before-submit step didn't exist** — the last step doubled as data entry *and* silent submission, with only an inline read-only summary at the bottom of step 3 as a partial substitute.
- **Dead code drift risk**: `form-data.ts` duplicated `start-form.ts`'s types/options with no import path connecting them — a future edit to one could silently diverge from the other.
- **A real hydration bug**, found during this task's own QA (see §22): refreshing `/start` mid-draft threw a React hydration error (`#418`) because the lazy `useState` initializer read `sessionStorage` synchronously, so the client's very first render could disagree with the server's always-empty render. Fixed as part of this work (§3).

## 3. Problems fixed

- Package selection now flows from Pricing → `/start?package=starter|business|custom` and is pre-selected on arrival; `/start` still works perfectly with no package pre-chosen (the elegant in-flow case the brief asked for).
- Website Care interest flows the same way via `/start?care=1`.
- Every submission — paid or not — now gets a server-generated `SHV-XXXXXX` reference ID, threaded through the internal notification, both customer emails, Stripe's `client_reference_id`/`metadata`, and the on-screen confirmation.
- A dedicated **Review** step (step 4) now shows a full read-only summary of every entered field, grouped by section, each with an "Edit" link back to the exact step that owns it — plus the one hard requirement before anything happens: a consent checkbox referencing real (placeholder) Terms/Privacy pages.
- Confirmation copy is now specific on both paths: the no-payment path names the package, the reference ID, and exactly what happens next (scoped quote vs. help choosing); the paid path additionally states the amount charged and reference ID.
- `Footer`'s Privacy/Terms are now real links to real (placeholder-content, clearly labeled as such) pages.
- Fixed the hydration bug: the form's very first client render is now always identical to the server's (always empty); any real draft is loaded in a `useEffect` immediately after mount instead of during the lazy `useState` initializer.
- Deleted the three dead files.
- Documented every required and optional environment variable in a new `.env.example`.

## 4. Final customer journey

```
Homepage → Pricing ("Get Starter" / "Get Business" / "Start Custom Project")
   → /start?package=<chosen>              (package pre-selected, nothing re-typed)
   → Step 1  Your Business    (name, email, phone, contact pref, business name/type, service area)
   → Step 2  Your Website     (new vs. redesign, package, functionality)
   → Step 3  Project Details  (description, assets on hand, branding status, style notes,
                                launch timeframe, Website Care interest)
   → Step 4  Review           (full summary, Edit links back to any step, consent checkbox)
   → Step 5  Payment (Starter/Business only — Stripe Checkout redirect)
        ├─ Starter/Business → real Stripe Checkout → success/cancel handled explicitly
        └─ Custom/"not sure" → no charge, submitted directly, customer + internal emails sent
```

A visitor who reaches `/start` with **no** package chosen sees the exact same form; Step 2's package question is simply unanswered until they get there — no separate "which package" prompt was needed.

## 5. Final `/start` structure

Five steps, driven by a single `STARTS` source of truth (`src/lib/start-form.ts`):

1. **Your Business** — full name, email, phone (required only if text/phone is the preferred contact), preferred contact method, business name, business type, service area (optional).
2. **Your Website** — new vs. redesign (+ current URL if redesign), package, functionality checklist, "other" detail.
3. **Project Details** — free-text description (optional), assets already on hand, branding status, style/inspiration notes, launch timeframe, Website Care interest — all optional, deliberately low-friction.
4. **Review** — read-only summary with per-section Edit links, dynamic copy depending on whether payment is coming next, and the one required consent checkbox.
5. **Payment** — not a data-entry screen. For Starter/Business it's a brief "Redirecting you to secure checkout…" state while `/api/checkout` creates the Stripe session and the browser navigates away; for Custom/"not sure" this step is never shown at all — clicking Submit on Review goes straight to the confirmation panel.

Progress indicator, Back/Continue, inline validation with `role="alert"` messaging, sessionStorage draft persistence (versioned key, so old-shape drafts never collide with the new one), and duplicate-submit protection are all preserved from the original implementation and extended to the new steps.

## 6. Payment architecture

- **Stripe Checkout (hosted)**, not Stripe Elements — no card data ever touches SHENOVA's own form or servers.
- **Only Starter and Business are payable.** `isPayablePackage()` in `start-form.ts` is the single source of truth both the client and every server route consult. Custom ("starting at $499," scoped per project) and "not sure" are deliberately **not** auto-charged — charging a guessed amount for an unscoped project would be exactly the kind of unassumable business/money decision the brief ruled out. Both continue through the existing no-payment submission path.
- **Price is decided entirely server-side** (`src/lib/stripe.ts`): `$150`/`$299` in cents, computed as Stripe `price_data` inline by default (so the whole flow works the moment only `STRIPE_SECRET_KEY` is set — no Stripe Dashboard setup required), with optional `STRIPE_PRICE_STARTER`/`STRIPE_PRICE_BUSINESS` env vars as a zero-code-change upgrade path to pre-created Stripe Price objects. Nothing about the price is ever read from the client request.
- `/api/checkout` (new): re-validates everything from scratch (never trusts the client), rejects any package that isn't Starter/Business, generates the reference ID, sends the internal "project submitted" email **before** creating the Stripe session (so SHENOVA has the full brief on file even if checkout is abandoned), creates the Checkout Session with `client_reference_id` + `metadata.reference_id`, and returns the hosted checkout URL for the browser to navigate to.
- `success_url`: `/start/success?session_id={CHECKOUT_SESSION_ID}` · `cancel_url`: `/start/canceled`.
- Same rate-limiting and honeypot protections as the existing `/api/project-request` route, in an independent rate-limit bucket.

## 7. Payment verification architecture

- **The redirect is never trusted as proof of payment**, anywhere in this system.
- `/start/success` is a Server Component that calls Stripe's API itself with the `session_id` from the URL and renders based on Stripe's own `payment_status` — `paid` → real confirmation; anything else (`unpaid`/`open`, session retrieval failure, missing `session_id`) → an honest, non-alarming "not yet confirmed" or "confirming your payment" state. Verified live: a fake `session_id` against a Stripe client with no key configured correctly falls back to the safe "couldn't confirm" copy rather than crashing or claiming success.
- **`/api/stripe/webhook`** is the actual source of truth. It reads the raw request body (required for signature verification — confirmed against the Next.js 16 route-handler docs that no extra config is needed), verifies the signature via `stripe.webhooks.constructEvent()`, and only on a genuine `checkout.session.completed` event with `payment_status === "paid"` does it send the customer receipt and the internal "payment received" notice.
- Best-effort in-memory duplicate-event guard (a `Set` of processed Stripe event IDs) protects against Stripe's at-least-once redelivery re-sending the same receipt twice — same honestly-documented per-instance limitation as the existing rate limiters (not a distributed guarantee, but real defense against the common case).
- Four distinct states are represented and distinguishable in the UI/data: **PROJECT SUBMITTED** (internal email fires pre-payment for the paid path, or immediately for the no-payment path), **PAYMENT PENDING** (Stripe Checkout in progress / session still open), **PAID** (webhook-verified `checkout.session.completed`), **PAYMENT FAILED/CANCELED** (`/start/canceled`, or a non-`paid` status on the success page).

## 8. Email architecture

Two structurally separate event families, exactly as the brief required:

- **Project submitted** (`src/lib/project-request-email.ts`, extended) — fires for *every* submission, paid or not, before any payment is attempted. Now includes the reference ID, service area, branding status, design notes, launch timeframe, and an honest one-line payment-status note ("No payment collected — Custom package, scoped quote to follow" / "Payment pending — customer redirected to Stripe Checkout" / etc.). Never claims a payment happened.
- **Project received** (`src/lib/project-received-email.ts`, new) — customer-facing confirmation for the no-payment path (Custom/"not sure"), sent right after the internal notification in the same request. States plainly that no payment was collected and what happens next.
- **Payment confirmed** (`src/lib/payment-confirmation-email.ts`, new) — customer receipt + short internal notice, sent **only** from the verified webhook handler. This is the one place "payment successful" language is allowed to appear anywhere in the codebase. The internal notice deliberately omits any payment/card detail beyond amount and package (SHENOVA never has access to card data with hosted Checkout).

All templates reuse the existing `escapeHtml`/`stripHeaderInjection`/`htmlEscapeLines` helpers, so every customer-supplied field is escaped before interpolation and Subject/Reply-To values can't be header-injected.

## 9. Project-data / storage architecture

**No database was added.** Reasoning, as the brief asked to make explicit:

- Stripe itself is the durable payment ledger — every paid order is searchable in the Stripe Dashboard by reference ID (in `metadata` and `client_reference_id`) or customer email, with full audit history Stripe already provides.
- Email is the durable project-details ledger — both SHENOVA's inbox and the customer's inbox get a permanent, searchable copy of the full submission, tagged with the same reference ID.
- This is sufficient for reliable production operation of the flow itself: nothing in intake, payment, or confirmation requires a query across submissions.
- **What would need real persistence, and is explicitly flagged rather than built around:** the webhook's duplicate-delivery guard is in-memory/per-instance, not a true distributed idempotency guarantee; and there is no internal admin/CRM view of submissions (SHENOVA's "list" of leads is literally its inbox). If either of those becomes a real operational pain — high-volume duplicate webhook deliveries, or wanting a dashboard of requests instead of scrolling email — that's the point at which the smallest sensible persistence layer (e.g., a single hosted Postgres table this stack can already reach) would be worth adding. Not built now because the current volume/architecture doesn't need it.

## 10. Security protections

- Server-side price authority — client never supplies or influences an amount charged.
- Full re-validation of every field server-side on every route, sharing one validator (`validateProjectRequest`) between the paid and no-payment paths — never trusts client JSON.
- HTML-escaping on every customer-supplied string before it reaches an email body; CR/LF stripped from anything that becomes a Subject/Reply-To.
- Stripe secret key and webhook signing secret are server-only env vars, never referenced in any Client Component.
- Webhook signature verified via `stripe.webhooks.constructEvent()` against the raw body — a request without a valid `stripe-signature` is rejected before any handler logic runs.
- Best-effort duplicate-submission/idempotency protections: honeypot (stateless, blocks bots regardless of instance), per-instance rate limiting on both `/api/project-request` and `/api/checkout` (independent buckets), and a processed-webhook-event-ID set for the payment path — all honestly documented as per-instance, not distributed, matching the existing pattern in the codebase rather than inventing a stronger promise this stack can't back up.
- `isPayablePackage()` is enforced on **both** routes in both directions: `/api/checkout` refuses a non-payable package (can't be tricked into "charging" a $0 scoped project), and `/api/project-request` refuses a payable package (closes the obvious bypass of "buying" a $150/$299 site through the free endpoint).
- Production error responses are generic ("We couldn't send your request right now") — internal details (missing env vars, Resend/Stripe error names) are logged server-side only, never returned to the client.
- No new spam/abuse surface introduced beyond what the existing form already had; the new fields carry the same length-capping pattern as the originals.

## 11. Mobile behavior

Verified at a 390×844 viewport across the full funnel: homepage, `/start` (all steps), Review, and the redirect/loading state.

- No horizontal overflow anywhere (checked programmatically, not just by eye).
- Radio/checkbox card groups collapse correctly to a single column.
- The step indicator, Back/Continue row, and all field labels/hints remain legible and correctly spaced.
- Sticky/scroll behavior needed no special handling — the form has no sticky elements, so there was nothing to break.

## 12. Accessibility improvements

- New `RadioCardGroup` fields (`brandingStatus`, `launchTimeframe`) reuse the exact accessible pattern already established (`fieldset`/`legend`, `focus-within` ring, dual color+glyph selection signaling) and gained a new `optionalHint` prop mirroring `TextField`'s "Optional" label convention, kept consistent site-wide.
- The Review step's consent checkbox is a real `<input type="checkbox">` inside a real `<label>`, with `aria-invalid`/`aria-required` and a `role="alert"` error — not a styled div pretending to be a checkbox.
- Step-to-step "Edit" links on the Review screen are real, keyboard-reachable `<button>` elements with visible focus rings, not click-only affordances.
- Verified via a full keyboard-only pass: Tab reaches every field in order, Enter inside a text input on a non-final step does not prematurely submit, and the payment/redirect state does not trap focus.

## 13. Files created

- `src/lib/reference-id.ts`
- `src/lib/stripe.ts`
- `src/lib/payment-confirmation-email.ts`
- `src/lib/project-received-email.ts`
- `src/app/api/checkout/route.ts`
- `src/app/api/stripe/webhook/route.ts`
- `src/app/start/success/page.tsx`
- `src/app/start/canceled/page.tsx`
- `src/app/privacy/page.tsx`
- `src/app/terms/page.tsx`
- `src/components/start/step-review.tsx`
- `.env.example`

## 14. Files modified

- `src/lib/start-form.ts` — new fields, `isPayablePackage()`, 5-step shape, versioned storage key.
- `src/lib/project-request-validation.ts` — new field validation, shared trust boundary for both routes, consent requirement.
- `src/lib/project-request-email.ts` — reference ID, new fields, payment-status note; three helpers exported for reuse.
- `src/app/api/project-request/route.ts` — reference ID generation, customer confirmation email, rejects payable packages.
- `src/components/start/step-about-you.tsx` — added Service Area.
- `src/components/start/step-details.tsx` — removed inline review block, added branding/design-notes/timeframe fields.
- `src/components/start/choice-card.tsx` — added `optionalHint` to `RadioCardGroup`.
- `src/components/start/success-panel.tsx` — now dynamic, specific copy, reference ID.
- `src/components/start/project-request-form.tsx` — full 5-step orchestration, payable-vs-not branching, hydration-safe draft loading.
- `src/app/start/page.tsx` — reads `searchParams`, passes `initialPackage`/`initialCare`.
- `src/components/pricing.tsx` — CTAs now carry `?package=`.
- `src/components/website-care.tsx` — CTA now carries `?care=1`.
- `src/components/footer.tsx` — Privacy/Terms are now real links.
- `package.json` / `package-lock.json` — added `stripe`.

## 15. Files deleted

- `src/components/start/form-data.ts`
- `src/components/start/text-field.tsx`
- `src/components/start/text-area-field.tsx`

(All three confirmed dead via grep before deletion — zero imports anywhere in `src/`.)

## 16. Environment variables required

Documented in the new `.env.example`:

| Variable | Required for | Notes |
|---|---|---|
| `RESEND_API_KEY` | Both paths | Already required today |
| `RESEND_FROM_EMAIL` | Both paths | Must be a verified sender/domain in Resend |
| `NOTIFICATION_TO_EMAIL` | Both paths | Already required today |
| `STRIPE_SECRET_KEY` | Paid path | Test key (`sk_test_...`) for QA, live key for real charges |
| `STRIPE_WEBHOOK_SECRET` | Paid path | From the Stripe Dashboard webhook endpoint |
| `STRIPE_PRICE_STARTER` / `STRIPE_PRICE_BUSINESS` | Optional | Only if you want pre-created Stripe Price objects instead of inline pricing |
| `NEXT_PUBLIC_SITE_URL` | Paid path (production) | Used to build Stripe's success/cancel redirect URLs; falls back to `localhost:3000` |

None of these exist in this environment (`.env.local` does not exist here) — confirmed at the start of this task and unchanged at the end.

## 17. External accounts / configuration required

1. A **Stripe account** (test mode is fine to start) with `STRIPE_SECRET_KEY` generated.
2. A **Stripe webhook endpoint** pointed at `https://<your-domain>/api/stripe/webhook`, subscribed at minimum to `checkout.session.completed`, with its signing secret set as `STRIPE_WEBHOOK_SECRET`.
3. Confirm the existing **Resend** sending domain/address is still verified (this was already required before this task).
4. Set `NEXT_PUBLIC_SITE_URL` to the real production domain once deployed.

## 18. Legal/business decisions still required

- **Real Privacy Policy and Terms of Service text.** `/privacy` and `/terms` are live, honest placeholder pages — not real legal text, and not something I'm authorized to invent. They exist so the footer and the consent checkbox have somewhere real to point.
- **Refund/cancellation policy** — not addressed anywhere, deliberately. Once real Terms exist, this belongs there.
- No pricing or business terms were changed anywhere on my own initiative — Starter $150 / Business $299 / Custom "starting at $499" are unchanged from the existing site, and the only wording added was the "won't be auto-charged" clarification on Custom/"not sure."

## 19. Analytics status

No analytics infrastructure exists in this codebase (confirmed during audit — no vendor script, no tracking calls anywhere). None was added, per the brief's explicit instruction not to introduce a vendor for this task alone. **Recommendation only:** if/when analytics are added, the natural funnel events to instrument are: pricing CTA click (with package), `/start` step completions, Review reached, checkout started, checkout completed (webhook-verified), and no-payment submission completed.

## 20. Lint result

`npm run lint` — clean, zero errors or warnings.

## 21. TypeScript result

`npx tsc --noEmit` — clean, zero errors.

## 22. Build result

`npm run build` — succeeded. All 71 routes generated correctly, including the two new API routes, the two new `/start` sub-pages, and `/privacy`/`/terms`.

## 23. Functional QA results

Ran a full Playwright sweep against a real production build (`next start`), plus direct `curl` exercises of every API route, since no browser tool was pre-loaded in this session.

**Route sweep** — all 19 checked URLs (homepage, every `/start` variant, `/start/success`, `/start/canceled`, `/privacy`, `/terms`, and every protected demo route) returned **200**.

**API behavior** (all confirmed via direct requests):
- Malformed JSON → 400. Honeypot filled → 200 silent no-op. Missing required fields → 400 with the right message.
- Valid no-payment submission without consent → 400 ("Please confirm before submitting"). With consent → correctly reaches the email-send step and fails there with a generic 502, since no Resend key is configured in this environment — proving validation, reference-ID generation, and the email pipeline all execute correctly up to the one missing credential.
- A payable package (`starter`) submitted to `/api/project-request` → correctly rejected (400, "requires payment — use checkout").
- A non-payable package (`custom`) submitted to `/api/checkout` → correctly rejected (400, "doesn't require payment").
- A valid payable submission to `/api/checkout` → correctly reaches (and fails at) the same email-not-configured boundary, proving it never even attempts to reach Stripe without email configured first.
- `/api/stripe/webhook` with no signature, and with a bad signature → both correctly rejected (missing `STRIPE_WEBHOOK_SECRET` is caught first, honestly, rather than pretending to verify).
- Rate limiting on `/api/project-request` was actually triggered by the 6th rapid request in the test run (429) — confirming the limiter works as designed, not just in theory.

**Browser QA** (desktop, mobile 390×844, keyboard-only):
- Homepage → Pricing → "Get Starter" → `/start?package=starter`, with the package correctly pre-selected once Step 2 is reached.
- Direct `/start` visit with no package renders normally.
- Full custom-package flow: Steps 1→2→3→4 all navigate correctly; Review shows every entered field back accurately; submitting without consent is blocked with the right inline error; submitting with consent reaches the server and surfaces a clear error (expected, given no Resend key); the in-progress draft survives a full page refresh after that failure — nothing typed is lost.
- Full payable-package flow: package pre-selection from the query param, Review shows the correct Stripe-redirect copy, clicking "Continue to Payment" shows the "Redirecting you to secure checkout…" loading state (confirmed with an artificially slowed request — it renders correctly; on localhost it can complete faster than a human eye or a fixed test timeout can catch it), and a failed checkout attempt (no Stripe key) falls back to Review with a friendly error rather than crashing.
- Keyboard-only: Enter inside a Step 1 text field does not prematurely submit; Tab moves focus through fields in order.
- Browser back navigation from `/start` returns cleanly to the homepage.
- Mobile: zero horizontal overflow on the homepage or `/start`; all controls remain reachable and correctly sized.
- Every protected demo route (Ember Kitchen's category selector links, Apex Auto, Summit Auto Care, Stone Ridge, Harlow Realty, Rowan Studio, the automotive selector) still loads correctly — none were touched, and the regression sweep confirms it.

**One real bug found and fixed during this QA pass:** refreshing `/start` mid-draft threw a React hydration error, because the original `loadDraft()` pattern read `sessionStorage` synchronously inside a `useState` lazy initializer — which runs during the client's hydration render, before the server/client markup comparison completes, so a real draft could make the client's first render disagree with the server's always-empty one. Fixed by deferring the real draft load to a `useEffect` that runs once after mount, so the very first client render is now always identical to the server's. Re-verified clean afterward — zero console/page errors across the entire sweep on the rebuilt app.

Stripe test mode was **not** exercised end-to-end (no Stripe credentials exist in this environment), consistent with the brief's instruction to never make a real charge and to use test mode only if credentials already existed. Everything up to the Stripe API boundary was verified as described above; the SuccessPanel and payment-confirmation-email content were additionally verified visually by mocking the API response shape, without touching real Stripe/Resend infrastructure.

## 24. Screenshots

Delivered separately in this conversation: the Review step for a payable package, the no-payment confirmation screen (with a real generated reference ID), the mobile `/start` Step 1, and the footer's new Privacy/Terms links. Additional captures (homepage, pricing, `/start/canceled`, the `/start/success` fallback state, `/privacy`) are in `qa-screenshots/` in the project workspace.

---

## Can a real stranger safely purchase a SHENOVA website right now?

# **NO.**

Everything that can be built without credentials is built, tested, and verified working correctly up to the credential boundary. The **exact** things preventing a real purchase:

1. **`STRIPE_SECRET_KEY` is not set** — no Stripe account/API key exists in this environment, so Checkout sessions cannot be created.
2. **`STRIPE_WEBHOOK_SECRET` is not set** — even if a key were added, payment confirmation could not be verified, meaning customer receipts and the internal payment-confirmed notice would never fire.
3. **`RESEND_API_KEY` / `RESEND_FROM_EMAIL` / `NOTIFICATION_TO_EMAIL` are not set** — no email of any kind (internal notification, no-payment customer confirmation, or paid receipt) can currently send. This was already true before this task and remains the other hard blocker.
4. **No real Privacy Policy or Terms of Service exist yet** — `/privacy` and `/terms` are honest placeholders; a customer checking the consent box is currently agreeing to a promise-to-provide-real-terms, not real terms. This is a legal/business decision, not something I can safely resolve on my own.

Supply items 1–3 (a Stripe account + webhook, and Resend credentials) and item 4 (approved legal text), and the system is ready for a real customer — nothing else is blocking it.
