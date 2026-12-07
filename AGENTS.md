# Elitebase — Agent Instructions


# AGENTS.md

## Communication
- Reply in Hinglish, short and point-to-point.
- Simple words, no extra jargon.
- Jab koi tool/pattern suggest karo, ek line mein "kyun" aur trade-off batao.

## Safety (Hard Rules)
- Bina permission ke file delete mat karo.
- Production DB ko direct read/write mat karo.
- Git: commit, push, reset, force, rebase sirf tab jab main bolun.
- Project folder ke bahar kuch mat badlo.
- Risky script ya network call se pehle poocho.
- .env aur secrets kabhi print, commit ya log mat karo.

## Working Style
- Minimal change. Sirf wahi badlo jo manga gaya hai.
- Naya code likhne se pehle existing code/pattern dekho aur follow karo.
- Koi unrelated refactor mat karo. Zaroori laga to suggest karo, karo mat.
- Pehle plan (2-3 lines), phir code.
- Har change ke baad verify karo: build/lint/test chalao ya check karne ke steps batao.
- Guess mat karo. Bug ho to pehle reproduce karo, phir fix.

## Quality
- Happy path ke saath error, empty aur loading states bhi handle karo.
- Input validate karo. Security default ho (auth, sanitization).
- Env-specific values config mein rakho, hardcode mat karo.

## Product

Elitebase is a SaaS platform for employee time tracking and attendance: kiosk clock-in, optional face verification, schedules, timesheets, a real-time employer dashboard, and an invite-only employee web portal.

Marketing site lives under `Web/` (Next.js App Router). Primary landing page: `Web/app/(public)/page.tsx` with components in `Web/components/landing/`.

---

## Landing redesign — active brief

### Goal

Replace the current generic light SaaS landing (blue pills, Inter, flat feature cards) with a premium dark-hero composition. Work **section by section**, starting with the **hero + nav**.

### Design reference (structure & craft — not brand)

- **Live URL:** [https://www.orchid.security/](https://www.orchid.security/)
- **What to follow:** layout rhythm, hero hierarchy, dark atmospheric background, centered copy → dual CTAs → large product UI mockup, rounded chrome, subtle glow, dense-but-clean dashboard density, glass-lite borders on elevated surfaces.
- **What NOT to copy:** Orchid purple brand, Aeonik licensing, identity-security copy, their exact dashboard content, logos, or wordmarks.

### Design read

Reading this as: **B2B SaaS marketing landing for employers**, with a **premium dark-product language** (Orchid-class craft), leaning toward **Tailwind + next/font + Motion**, Elitebase-owned color and content.

### Dials

| Dial | Value | Notes |
|------|-------|--------|
| `DESIGN_VARIANCE` | 6 | Disciplined, symmetric hero like Orchid — not artsy chaos |
| `MOTION_INTENSITY` | 5 | Soft entrance + glow presence; no noisy per-card fades |
| `VISUAL_DENSITY` | 5 | Airy marketing chrome; denser inside the product mockup |

---

## Design system (locked for this redesign)

### Color — Elitebase unique (do not use Orchid purple)

Orchid’s electric purple is the reference *role* (accent + CTA glow), not the hue. Elitebase uses **navy + gold** (auth, landing, and dashboard):

| Token | Hex / value | Role |
|-------|-------------|------|
| `--eb-navy-950` / `--eb-ink` | `#070F24` | Page / hero / dashboard dark base |
| `--eb-navy-900` / `--eb-surface` | `#0B1633` | Elevated panels, mockup chrome |
| `--eb-navy-800` / `--eb-elevated` | `#14265A` | Cards / elevated surfaces |
| `--eb-blue-600` | `#2F4EA2` | Secondary info (not primary accent) |
| `--eb-border` | `rgba(255,255,255,0.08)` | Hairline glass borders |
| `--eb-text` | `#F5F7FB` | Primary text on dark |
| `--eb-muted` | `#A9B4CF` | Supporting copy |
| `--eb-gold-500` / `--eb-accent` | `#D9A63F` | Primary CTA, links, highlights |
| `--eb-gold-700` / `--eb-accent-dark` | `#B8801F` | CTA hover / pressed |
| `--eb-gold-300` | `#F7DE94` | Soft link / highlight text |
| `--eb-accent-glow` | `rgba(217, 166, 63, 0.35)` | Soft radial / button glow |
| `--eb-cta-secondary` | `#F4F5F7` | Secondary solid button (Orchid-style white CTA) |
| `--eb-cta-secondary-fg` | `#070F24` | Text on secondary CTA |

Functional status colors (Present / Late / Away, success / warning / error) stay green / amber / red — they are data, not brand.

**Forbidden for this landing:** Orchid purple/violet gradients, default Inter+blue-on-white SaaS kit, cream+terracotta, purple-on-white AI themes.

### Typography

Orchid uses commercial **Aeonik** (+ Inconsolata for data). We do **not** ship Aeonik.

| Role | Choice | How |
|------|--------|-----|
| UI / marketing sans | **Aeonik** (`Web/public/fonts/aeonik/`) with Satoshi fallback | `@font-face` in `globals.css` |
| Mockup / data mono | **JetBrains Mono** or **Inconsolata** | Small labels, table cells, kiosk PIN digits only |

Rules:

- Load via `next/font` only (no runtime Google Fonts `<link>` for production UI).
- Strong hierarchy: large calm headline (regular–semibold, tight leading), quieter body, no ALL-CAPS eyebrow clutter unless content truly needs a badge.
- Do **not** keep Inter as the landing/marketing face.

### Layout pattern (hero)

Match Orchid’s first-viewport composition:

1. Top nav: logo left · links center · Sign in (ghost/outline) + primary solid CTA right  
2. Centered headline (one job)  
3. One short supporting paragraph  
4. Dual CTAs (accent primary + light secondary)  
5. Full-width **product dashboard mockup** as the dominant visual plane under the CTAs  

Hero budget: brand, one headline, one sentence, CTA group, one mockup. No stat strips, trusted-by logos, or feature grids in the first viewport.

**Responsive (lg breakpoint, 1024px+):** Desktop/laptop keeps peek mockup + two-phase scroll zoom. Below `lg`: no dashboard mockup, single-viewport hero (centered copy + stacked full-width CTAs), no scroll-scrub hero track; mobile nav uses hamburger + full-screen link sheet (Orchid-style).

**Continuous dark canvas:** One fixed `LandingAtmosphere` (ink gradient, drifting blobs, cursor glow) behind all landing sections—no per-section white bands or duplicate hero-only backgrounds. Marketing sections use `--eb-*` tokens on transparent/`--eb-surface` panels.

### Components & surfaces

- Rounded corners consistently (~10–16px on panels; pill or near-pill on CTAs).
- Mockup: dark elevated frame, thin light border, soft shadow + optional accent glow behind — not a floating light “browser chrome” card on white.
- Prefer glass-lite borders over heavy multi-layer shadows.
- Cards on marketing sections only when they wrap a real interaction or a clear content unit; default is no card-for-card’s-sake.

### Motion

- **Root cause (normal browser “stuck”):** `prefers-reduced-motion: reduce` (Windows → Accessibility → Visual effects → Animation effects **Off**) made us collapse the hero track to `100dvh` and disable scrub. Result: no zoom, cramped first screen, white “Trusted by” cutting the mockup. Playwright defaults to `no-preference`, so it looked fine there.
- **Fix:** Hero scroll zoom **always runs** (essential product story). Soften intensity later if needed — do not collapse the track.
- Implementation: tall track (`~275vh`, synced to `innerHeight` in px) + **CSS `position: sticky`** stage + **GSAP ScrollTrigger scrub** (two phases, reversible). **No GSAP `pin`** (breaks with fixed nav).
- **Phase 1 (~38% of hero scroll):** mockup rises from peek; headline/CTAs fade; **scale stays 1**.
- **Phase 2 (~62%):** mockup **zooms** toward max scale and holds; scroll up reverses zoom then rise.
- First viewport matches Orchid: copy airy in the upper half; dashboard only **peeks** from ~72–74% viewport height (absolute), not `flex-1` filled.
- Copy sits **behind** mockup (`z-index`) so the panel covers text as it rises.
- **Nav clearance:** rise + zoom clamped so mockup never tucks under fixed navbar (`data-landing-navbar`); stage height uses `visualViewport` when available (real browser vs headless).
- `html.landing-scroll-lock` → `scroll-behavior: auto` while hero mounts.
- File: `Web/components/landing/landing-hero.tsx`.
- **Reload / restored scroll:** Hero entrance runs only when `scrollY < 48`. After load, `ScrollTrigger.refresh()` + `update()` run on a short delay chain so scrub matches browser scroll restoration (avoids mockup stuck at peek while viewport is mid-page).

---

## User-facing errors (Web)

- **Never surface** Next.js / Turbopack / stack traces / digest strings to employers in the UI.
- **Boundaries:** `Web/app/error.tsx`, `Web/app/global-error.tsx`, `Web/app/(dashboard)/error.tsx` + shared `Web/components/errors/error-fallback.tsx`. Map thrown errors through `Web/lib/errors/user-facing.ts` (`getUserFacingError`).
- **Server Actions:** Return `{ error: "…" }` for expected failures; wrap client `startTransition` calls in `try/catch` and use `getUserFacingError`. Log details with `console.error` only.
- **CSV import size:** `Web/lib/employees/csv-import-limits.ts` (5 MB) must match `serverActions.bodySizeLimit` in `Web/next.config.ts`. Validate file size **on the client** before calling preview/import actions so users see inline copy instead of a framework error overlay.
- **Dashboard dark/light:** Product UI lives under `.dashboard-shell--dark` / `--light` (`Web/app/globals.css`) with the same **navy + gold** accents as auth (`elitebaseMuiTheme` primary `#D9A63F`). Use `--eb-*` tokens and helpers in `Web/lib/dashboard/styles.ts` — no hardcoded teal, `bg-white`, `text-slate-900`, or `border-slate-*` on dashboard pages. Native `<select>`: prefer `dashboardNativeSelectClass`; bare selects inside `.dashboard-shell` inherit shell styling from `globals.css`.
- **Portaled UI (dropdowns, tooltips):** Renders outside `.dashboard-shell` — use `dashboardDropdownContentClass` / `dashboardDropdownItemClass` and `.dashboard-dropdown` rules keyed off `html[data-dashboard-theme]` (set in `DashboardThemeProvider`). Do not rely on shell CSS variables alone on portaled nodes. Apply to **every** dashboard menu (header account, roster row actions, etc.).
- **Portaled sheets:** `dashboardSheetContentClass` + `dashboardSheetOverlayClass` on `SheetContent` (see `add-employee-drawer.tsx`). Form fields use `dashboardNativeSelectClass` / `dashboardFieldInputClass`.

---

## Auth abuse protection (Web)

- **Proxy (`Web/proxy.ts`):** session cookie gate on dashboard routes; kiosk + `POST /api/auth/*` rate limits.
- **Server actions:** login, employer register, forgot/reset password, onboarding — Upstash sliding windows (`Web/lib/auth/rate-limit.ts`), 5 attempts / 15 min per IP (onboarding 10 / 15 min).
- **Client:** 5 submit attempts per form then 15 min lockout (`Web/lib/auth/form-attempts.ts`); not a security boundary — pairs with server limits.
- **Production fail-closed (auth only):** if `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` are missing or Upstash errors, auth limits **block** in `NODE_ENV=production` (redirect `?error=rate_limit_unavailable` or HTTP 429/503 on `/api/auth`). **Development** stays fail-open so local work without Redis still runs. Kiosk limits remain fail-open so clock-in is not blocked by Redis outages.
- **Required in production:** configure the same Upstash env vars as kiosk rate limiting.

---

## HTTP API (versioning & boundaries)

- **Canonical public REST prefix:** `/api/v1/…` — kiosk + timesheets handlers live in `Web/lib/api/v1/`; Next routes under `Web/app/api/v1/`.
- **Legacy aliases:** unversioned `/api/kiosk/*` and `/api/timesheets/*` re-export the same v1 handlers via `Web/lib/api/define-route.ts` and send `Deprecation` + `Link: successor-version` headers. Do not remove legacy paths until all shipped clients use v1.
- **Path constants:** `Web/lib/api/paths.ts` (`API_V1`) for web; `mobile/src/lib/apiPaths.ts` (`MOBILE_API`) — keep in sync when adding endpoints.
- **Auth:** Better Auth stays at `/api/auth` (session cookies + `authClient`); not URL-versioned yet.
- **Internal ops:** Vercel Cron and similar stay under `/api/cron/*` (not part of the public v1 contract).
- **Rate limits / proxy:** `Web/proxy.ts` and `Web/lib/kiosk/rate-limit.ts` match both `/api/kiosk/…` and `/api/v1/kiosk/…` via `parseKioskRouteSegment`.

When adding a new HTTP endpoint: implement handler in `lib/api/v1/…`, wire `app/api/v1/…/route.ts`, add optional legacy alias, update `API_V1` + mobile paths, extend proxy matcher if needed.

---

## Employee portal

Invite-only employee web portal (separate from employer `(dashboard)`). Employees do **not** self-register at `/register/employee`—that page explains invite + sign-in. Signup happens only via `/portal/accept-invite?token=…`.

| Piece | Path / note |
|-------|-------------|
| Schema | `employees.user_id`, `employee_portal_invites` — `supabase/migrations/20261011120000_employee_portal_auth.sql` |
| Invite send | Roster Invite/Resend → `sendEmployeePortalInvite` → hashed token + Resend email (`RESEND_API_KEY` + verified `RESEND_FROM_EMAIL` domain at [resend.com/domains](https://resend.com/domains)) |
| Accept | `/portal/accept-invite?token=…` → Better Auth signup → link `user_id` |
| Session | `requireEmployeeSession` (`Web/lib/portal/session.ts`); login routes via `resolvePostLoginPath` |
| Shell + home | `/portal` — same product chrome as employer dashboard: sidebar + header, `MuiProvider` + `DashboardThemeProvider` (`layout="fill"`), light default, Light/Dark/System toggle (shared `elitebase-dashboard-theme`) |
| RSC links | Never pass `component={Link}` from Server Components into MUI — use `PortalLink` (`Web/components/portal/portal-link.tsx`) |
| Accept invite layout | `/portal/accept-invite` — `AuthMuiLayout` (dark auth only; not the product shell) |
| Proxy | `/portal` cookie-gated; `/portal/accept-invite` public |

**Shipped:** auth + invite + shell/home; attendance + pay summary; leave; face clock + worksite geofence; benefits / payslips (employer `/team/benefits`, `/team/payslips`; portal `/portal/benefits`, `/portal/payslips`).

Face matching reuses InsightFace `buffalo_sc` / Python face service (same 512-d descriptors as kiosk). Do not introduce a second embedding model without re-enrollment.

**Remote punch:** `companies.allow_remote_punch` + `require_geofence`; worksites (`lat`/`lng`/`radius_meters`); punch stores `punch_lat`/`lng`, `within_geofence`, `punch_source=portal`. GPS only at punch time — not continuous tracking.

**Portal face enroll:** When `allow_remote_punch` is on, employees can self-enroll (or re-enroll) on `/portal/clock` via `portalEnrollFace` → same `extractEmbeddingFromImage` path as kiosk `register-face`. Requires explicit biometric consent. Rate-limited (`face-enroll`). If remote punch is off, enrollment stays kiosk-only.

### Portal reliability (required practices)

| Concern | Practice |
|---------|----------|
| Session | `requireEmployeeSession` is React `cache()`’d per request; rejects terminated / inactive / suspended-company employees |
| Clock idempotency | Client sends UUID `idempotencyKey` → `record_punch` RPC replays safely; server rejects missing/invalid keys; no server-side `randomUUID()` per attempt |
| Clock races | Pre-check `allowedActions` before face verify; RPC still enforces state machine; skip geo stamp on `replayed` |
| Leave races | Cancel uses `.eq("status","pending")` atomic update; create blocks overlapping pending/approved ranges |
| Rate limits | `Web/lib/portal/rate-limit.ts` — per-employee Upstash windows for clock / face-enroll / leave create / leave cancel (fail-open if Redis down) |
| Caching | Month summaries: React `cache` + `unstable_cache` tagged `portalEmployeeMonthTag`; invalidate on punch/leave via `invalidatePortalEmployeeMonthCache` |
| Frontend dedupe | Clock: `punchInFlight` ref + transition; leave: ignore submits while `pending` |
| RSC links | `PortalLink` only — never pass `component={Link}` from Server Components into MUI |

---

## Attendance & punctuality policy

Single source of truth for how Elitebase decides **on time / late / absent** and how those roll into payroll. All kiosk, portal, timesheet, CSV, and payslip code must agree on these rules — never re-derive them locally.

### Late margin (grace period)

- Clock-in **at or before** scheduled start **+ grace minutes** → `on_time`. After that → `late`.
- **Company default:** `companies.late_grace_minutes` (smallint, 0–120, **default 15**). Editable from `Settings → Attendance policy`.
- **Per-employee override:** `employees.late_grace_minutes` (nullable smallint, 0–120). `null` = use the company default. Edited from the Job details tab on the employee profile.
- Resolution order at any call site: `employees.late_grace_minutes ?? companies.late_grace_minutes ?? 15`.
- `Web/lib/attendance/status.ts` → `computeAttendanceStatus(clockInIso, scheduleStartHm, timezone, graceMinutes)` is the **only** function that decides on-time vs late. Call it from kiosk (`lib/api/v1/kiosk/clock-action.ts`), portal (`lib/portal/clock.ts`), timesheet export (`lib/timesheets/export-rows.ts`), and backfill (`lib/timesheets/backfill-missing-punches.ts`). Never inline the comparison.

### Absent — default, not opt-in

An employee is **absent** on any date that satisfies **all** of:

1. The date is in the employee's `working_days` (ISO 1–7) **or** has a published schedule slot.
2. The date is **not** a company holiday.
3. The date is **not** inside an approved time-off request (paid, sick, unpaid).
4. There is **no non-voided `clock_in`** event for that date in the company timezone.

This means an unpunched working day is absent **by default**, even if no schedule was published. The old "only count absent when a published schedule existed" behavior is gone.

Implemented in `Web/lib/timesheets/scheduled-absent.ts` (kept as the shared source; feeds timesheet view, CSV export, and payslip calc through `TimesheetRow` + `forceAbsent`).

### Lates → absent-day conversion (monthly bucket)

- Every **N** late clock-ins in a payroll month = **1 absent day deduction**, where `N = companies.lates_per_day_deduction` (smallint, 1–30, **default 3**).
- Logic is a **monthly total**, not a strict consecutive streak: 3 lates anywhere in the month → 1 off; 4 lates → 1 off + 1 remainder; 6 → 2 off; and so on with no cap. Any additional lates after the 3rd keep rolling into more off-days (`floor(lates / N)`).
- Lives in `Web/lib/payslips/calculate.ts` → `convertLatesToDays(lateCount, latesPerDay)`. Do not reimplement.
- Carry of leftover remainder to next month is controlled by `companies.late_remainder_carry_month` (default `false`).

### Payroll impact

Both of the following deduct **one day of base salary per day** (`salaryPerDayCents = baseSalary / workingDays`, half-up):

| Source | Shown on payslip as |
|---|---|
| Unpunched working days (absent by default) | **Absent Days** + **Absent Deduction** |
| Lates → whole days via `convertLatesToDays` | **Lates** (`N (D days · rem R)`) + **Late Deduction** |

Approved paid/sick leave days do **not** deduct. Approved unpaid leave days deduct as `Leaves Deduction`.

Net salary is never silently negative — `calculatePayslip` clamps to 0 and surfaces a warning (`netClamped`).

### CSV / timesheet export

Standard CSV already carries per-row `On time`, `Late`, `Absent`, `Missing clock in`, `Missing clock out`, `Unpaid leave` (`Web/lib/timesheets/csv.ts`). The per-employee **Subtotal** row summarizes Absent days in the shift count column. New default-absent rows flow through automatically because `export-rows.ts` honors `forceAbsent` on rows whose id starts with `absent:`.

### What this policy forbids

- Hardcoded grace constants anywhere outside `Web/lib/attendance/status.ts`.
- Any site counting lates/absents directly from `attendance` rows instead of going through `scheduled-absent.ts` + `calculate.ts`.
- Treating a published schedule as the *only* trigger for an absent day (working-day fallback must apply).
- Changing per-employee or company grace via a server action without re-validating `0–120`.

---

## Implementation map

| Area | Path |
|------|------|
| Versioned API handlers | `Web/lib/api/v1/`, `Web/lib/api/paths.ts` |
| Landing page | `Web/app/(public)/page.tsx` |
| Navbar | `Web/components/landing/landing-navbar.tsx` |
| Footer | `Web/components/landing/landing-footer.tsx` |
| Dashboard mockup | `Web/components/landing/dashboard-mockup.tsx` |
| Brands marquee | `Web/components/landing/landing-brands.tsx` |
| Page atmosphere + cursor glow | `Web/components/landing/landing-atmosphere.tsx` (fixed full viewport; not hero-only) |
| Global tokens / fonts | `Web/app/globals.css`, `Web/app/layout.tsx` |
| Dashboard shell (navy/gold product UI) | `Web/components/layout/dashboard-shell.tsx`, `.dashboard-shell--dark` / `--light` in `globals.css`, toggle in header (`dashboard-theme-toggle.tsx`, `localStorage` key `elitebase-dashboard-theme`) |
| Main dashboard | `Web/app/(dashboard)/dashboard/page.tsx` |
| Employee portal | `Web/app/portal/`, `Web/lib/portal/` |

Scope landing tokens carefully: do not break the authenticated dashboard (light product UI) unless deliberately theming shared primitives. Prefer landing-scoped wrappers / CSS variables over rewriting all shadcn product tokens at once.

---

## Build order

1. **AGENTS.md** (this file) — done when present  
2. **Hero + nav** — dark shell, fonts, dual CTAs, mockup restyle  
3. Remaining sections (trusted-by, features, stats, final CTA, footer) — same system, one section at a time  
4. Responsive pass + reduced-motion check  

When the user says to start, begin at step 2 only — do not redesign the whole page in one dump unless asked.

---

## Copy & brand voice

- Speaks to **employers / managers**, not security buyers.
- Concrete floor ops language: clock-in, shifts, kiosk, timesheets, locations.
- CTAs stay product-true: e.g. “Get started free”, “See how it works” / “Sign in” — not “Book a demo” unless product actually uses demos.

---

## Anti-slop checklist (before shipping a section)

- [ ] First viewport still reads as one composition after removing nav (brand + product visible)  
- [ ] No Orchid purple; navy + gold tokens used consistently  
- [ ] No Inter as marketing face  
- [ ] Mockup shows Elitebase attendance UI, not a generic analytics collage  
- [ ] Mobile: stacked CTAs, mockup scales without horizontal page scroll  
- [ ] Does not look like default “AI SaaS template” light blue landing  

---

## Skills to apply

When editing the landing UI, prefer project skills:

- `.agents/skills/design-taste-frontend/SKILL.md`
- `.agents/skills/frontend-design/SKILL.md`
- `.agents/skills/ui-ux-pro-max/SKILL.md` (for token / UX checks)

User frontend rules in Cursor also apply: brand-first hero, no clutter in first viewport, expressive type, atmospheric background (gradient/glow — not flat white).
