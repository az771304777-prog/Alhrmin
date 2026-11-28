# AI-HANDOFF.md — سجل تسليم العمل بين الوكلاء

> هذا الملف هو لوحة التسليم التشغيلية بين ChatGPT وCodex وOpenCode وأي وكيل هندسي آخر. يجب تحديثه في نهاية كل جلسة تغيّر حالة المشروع أو المهمة النشطة.

## 1) الحالة العامة

- **Product:** رحلة الحرمين
- **Repository:** `209qqwertyui-hash/Haramain-Journey`
- **Engineering stable branch:** `main`
- **Integration branch:** `develop`
- **Release policy:** `RELEASE_POLICY.md`
- **Scope governance:** `docs/00-SCOPE-GOVERNANCE.md`
- **Central instruction entrypoint:** `AGENTS.md`
- **Shared handoff state:** `AI-HANDOFF.md`
- **Project progress:** `PROJECT-PROGRESS.md`

## 2) الحالة الحالية

Phase 7 — **الاختبارات والإطلاق** — **INTERNAL ENGINEERING 100٪ / EXTERNAL LAUNCH GATES OPEN**. جميع حزم الهندسة الداخلية الحالية، بما فيها post-audit security/Production alignment عبر PR #100، مغلقة أو مدمجة، ولا توجد حزمة تنفيذ داخلية مفتوحة. Phase 4 تبقى عند **85٪ VERIFIED** لأن الـ15٪ الخاصة بالتفعيل الخارجي الحقيقي للدفع/الاسترداد/الصرف ما زالت خارجية ومؤجلة إلى بوابة الإطلاق.

- **New user-assigned task:** UI-REDESIGN-01 — unified Arabic RTL visual redesign across the web pages; owned by GitHub Copilot for this session. This is separate from the closed Phase 7 release packages.
- **New user-assigned task:** AUTH-TUNNEL-01 — support same-origin login/registration through HTTPS preview tunnels; owned by GitHub Copilot for this session. Changes are local and uncommitted; Git CLI is unavailable in this workspace.
- **AUTH-TUNNEL-01 delivered:** `assertTrustedOrigin` accepts only normalized Origins matching `APP_ORIGIN`, the request URL/Host, or `X-Forwarded-Host`; in non-production, a matching `*.devtunnels.ms`, `*.trycloudflare.com`, or localhost Origin is also accepted when the proxy omits its protocol header. Session and CSRF cookie options use forwarded protocol/request URL, keep `SameSite=Lax`, and omit `Domain`. Login, registration, and CSRF fetches explicitly use `credentials: "include"`. CSRF and Origin failures retain generic public responses but log a precise reason to `console.error`. No Auth.js/NextAuth integration exists. Exact UI message is returned by `authErrorMessage` for `REQUEST_NOT_ALLOWED`; there is a separate equivalent string in the admin login form.
- **AUTH-TUNNEL-01 files:** `src/modules/auth/request.ts`, `src/modules/auth/csrf.ts`, `src/modules/auth/session.ts`, `src/modules/auth/client.ts`, customer login/register pages and routes, auth CSRF/MFA/admin-OTP/logout routes, `src/app/api/account/deletion/route.ts`, `tests/auth/request-tunnel.test.ts`, and focused login/registration tests.
- **AUTH-TUNNEL-01 verification:** ESLint on all changed TypeScript files PASS; `tests/auth/request-tunnel.test.ts` + `tests/provider-portal/self-registration.test.ts` = 15/15 PASS; focused login tunnel/CSRF diagnostics = 2/2 PASS (5 skipped). Root TypeScript is blocked by pre-existing `src/app/mfa/page.tsx:11` (`redirect` undefined). The legacy `account-deletion-login` no-phone test expects 503, but the current OTP implementation resolves missing phone to `null` and continues; a broader run also cannot load `tests/release/p7c-production-config-contract.test.ts` because `.env.example` is absent. These are not fixed in AUTH-TUNNEL-01.

- **Phase 1:** 100٪ DONE.
- **Phase 2:** 100٪ DONE. PRs القديمة #50 و#47 و#43 و#28 أُغلقت في 2026-10-02 لأنها مدمجة أو superseded ولا تمثل عملًا متبقيًا.
- **Phase 3:** 100٪ DONE.
- **Phase 4:** 85٪ VERIFIED / 15٪ EXTERNAL ACTIVATION DEFERRED.
- **Latest Phase 4 closed package:** P4-E — Financial Release Gate — **DONE / CLOSED / MERGED 2026-10-02**.
- **P4-E merge:** PR #65 squash-merged to `main` at `fe8e0eb6b38e4a1efaebf05d1d2013b1da369819`.
- **Deferred external package:** P4-A final external provider activation, real refund submission, bank/payout execution and production timing/policy values; it must not be credited before the pre-launch integration gate.
- **Phase 4 deferral decision:** `docs/decisions/PHASE4-EXTERNAL-ACTIVATION-DEFERRED-2026-10-02.md`.
- **Current implementation branch:** none. PR #100 post-audit security/Production alignment is merged and closed; no internal runtime implementation package is open after it.
- **Latest merged package:** Phase 7 post-audit security alignment. PR #100 merged to `main@1e51f13de00c96f6bcd954314fa558be815b8110`; exact head `fe7d410e2591d8a74f5471db47927e2b4ec0dd52` passed GitHub CI #624 / run `37484144117` with **66/66** completed steps, including deterministic install, Prisma generation/migration verification, P7-A rehearsal, full tests, build, Expo config/Doctor/P6-F, Browser acceptance, Phase 3 release, P4 finance gates, P5 gates, provider/customer E2E, and security enforcement.
- **Current package:** none. Post-audit closure is **DONE / CLOSED / MERGED**. Production is aligned through **33 completed Prisma migrations**; Preview and Production are isolated for `DATABASE_URL` and `AUTH_SECRET`, with Preview-specific MFA/pricing secrets; Next.js is raised to `16.3.8`; CSP is hardened; provider payable settlement delay is snapshotted per obligation; Expo package/config drift is resolved. Production Vercel deployment for `main@1e51f13...` is READY and the post-deploy runtime-error check returned none. **Phase 7 internal engineering is 100٪ complete**. Remaining work is external activation/operational launch dependency work only unless a new internal scope is explicitly approved.
- **P7-G-INTERNAL-POLICY-01 verification:** TDD RED on `tests/admin/service-visibility.test.ts` failed exactly the two expected legacy-visibility assertions before implementation. Initial GREEN = 4 files / 18 tests PASS. GitHub CI #591 then correctly caught one stale P3-B public-discovery assertion expecting the removed Legacy `OR`; audit of that boundary also found two raw SQL Legacy visibility branches in `customer-discovery/results.ts`. Both raw SQL branches were removed, and the regression expectations now require approved-provider ownership with no `ownershipGrandfatheredAt` bypass. Focused post-fix verification = **6 files / 30 tests PASS** (`public-discovery-data`, `p3b-results-data`, service visibility, and service/provider/booking fixture production guards). Full root TypeScript had already passed after regenerating Prisma locally from the current schema; root ESLint passed; current `git diff --check` = PASS. Generated Prisma output was restored and is not part of this package.
- **P6-F closure evidence:** first `c018307` Android/iOS preview builds exposed the install-time Prisma config issue; `9fec255a926f540ccaffa149361eda76525006a3` fixed it with no-DB-safe Prisma client generation. On code head `9fec255`: full Mobile suite = **23 files / 231 tests PASS**; no-DB `prisma generate` + root `postinstall` PASS; Mobile TypeScript PASS; root lint PASS; production build PASS with 89/89 pages; Expo Doctor **21/21 PASS**; EAS Android preview build `977dfdc3-30e2-4798-8fb1-5eda5ba32703` = **FINISHED** internal APK; EAS iOS preview build `1f56ab5c-8b5f-4e48-81d8-2cad615fcacb` = **FINISHED** simulator build. Final documentation head `9a28be22b84055bcf2cba9ba436009a753541203` passed GitHub CI #560 / run `37270993764`, Vercel READY and exact-head Codex review with no major issues before PR #78 merged at `63e4ae6`. No store submission, external money activation, notification-provider backend activation, Universal/App Links activation, or committed release secrets occurred.
- **Phase 5 progress:** **100٪ DONE / CLOSED** after P5-E release-gate closure.
- **Verified existing admin surfaces:** providers/approvals, services, bookings, finance, users/support, and content/offers are real operational pages/APIs.
- **P5-A closure evidence:** implementation head `1645e6b096023f4dc3434db32e042743f82f80ce`; GitHub CI #485 / run `37101293527` SUCCESS; exact-head Vercel Preview READY; Test-DB isolation PASS; authenticated Preview login PASS; MFA confirm HTTP 200; `/admin/dashboard` HTTP 200; providers/bookings/services/finance admin routes HTTP 200; temporary Test ADMIN/MFA/grants/audit/rate-limit cleanup verified zero.
- **P5-B closure evidence:** implementation head `073f2fa62bdbf81709e0d4da86cdce483defe231`; GitHub CI #510 / run `37112239552` SUCCESS; P5-B unit/security, browser acceptance and PostgreSQL support gate PASS; exact-head Vercel Preview `dpl_HiQb1ej4AS7gJRXYDrm3WyPgr8DG` READY after moving branch-scoped `DATABASE_URL`/`AUTH_SECRET`/`MFA_ENCRYPTION_KEY` without reading their values; Preview Test-DB isolation PASS; authenticated ADMIN + MFA smoke PASS for customer lookup/detail, case creation, internal note, status transition, support list and dashboard support task; runtime error/fatal logs = none; all disposable Test users/support/MFA/audit/rate-limit/booking/trip/provider rows cleaned to zero; no Production mutation and no external money activation.
- **P5-C closure evidence:** implementation head `58a6a8ed3720f1f2baf5499bf35be813f55b80b8`; GitHub CI #523 / run `37124863388` SUCCESS, including P5-C unit/security, PostgreSQL gate, Browser acceptance and regressions; exact-head Vercel Preview `dpl_ECj9GEGDEJ7ZtL8BbevAAi62o4XN` READY on the same SHA. Preview-to-Test binding was proven by registering a disposable account through Preview and observing it only in Supabase Test; temporary ADMIN login reached the MFA enrollment boundary, confirming privileged MFA enforcement remains active. Owner decision: manual MFA enrollment/code entry is not required for disposable test accounts; the automated P5-C Browser acceptance remains the authoritative ADMIN+MFA functional proof and passed. Preview error/fatal logs = none; unresolved Vercel toolbar threads = none; disposable Test user/MFA/audit/rate-limit rows cleaned to zero; no Production mutation, no external money activation, and no secret values were exposed.
- **P5-D closure evidence:** implementation head `b0dd21a25dd29f0ced8d1a708a23d3ff4cf4ae9b`; GitHub CI #530 / run `37138187804` SUCCESS, including P5-D unit/security, Browser acceptance, PostgreSQL P5-D reports gate and all existing regressions. Exact-head Vercel Preview redeploy `dpl_8ww5kBCVFo9oXsSKoYTkmjTGGjwM` is READY on the same SHA. The package delivered real `/admin/reports`, bounded 7/30/90-day reporting, support/content/operations summaries, `VIEW_FINANCE`-gated currency-safe finance reporting, and derived needs-attention groups with no Alert/Notification table or fake notification UI. During closure, the first disposable Preview registration exposed that P5-D had inherited the global Preview `DATABASE_URL` pointing at Production; that single CUSTOMER row had no bookings/audits/MFA/rate-limit dependencies and was deleted immediately to zero. Existing sensitive branch-scoped `DATABASE_URL`/`AUTH_SECRET`/`MFA_ENCRYPTION_KEY` metadata was then moved from the closed P5-C branch to P5-D through Vercel API by changing only `gitBranch`/target without reading or resending secret values. After redeploy, a second disposable registration appeared in Supabase Test and not Production; Test cleanup is zero and final Production fixture count is zero. Preview `/admin/reports` redirects unauthenticated users to `/admin/login`; runtime error/fatal logs = none; unresolved Vercel toolbar threads and PR review threads = none; no external money activation occurred.
- **P5-E closure evidence:** release candidate head `422950ca4a80b777b62e49ecf9f3af6b1118595f`; exact-head GitHub CI #535 runs the P5-E contract, integrated Browser acceptance and read-only central-admin release audit; exact-head Git Vercel Preview `dpl_6aP3TGiq7r7ijK8pVcftiTjkunYM` is READY and metadata binds it to the same SHA. Branch-scoped Preview `DATABASE_URL`/`AUTH_SECRET`/`MFA_ENCRYPTION_KEY` metadata is on P5-E without secret-value reads. Preview-to-Supabase-Test binding was proven with a temporary published marker visible through the exact-head Preview; Test cleanup returned zero and Production has no current `EditorialContent` table/fixture path. Runtime error/fatal logs = none; PR/Vercel unresolved threads = zero; no Production mutation and no external payment/refund/bank/payout activation.
- **Remaining Phase 5 gaps:** none.
- **Non-blocking open PRs:** only draft PR #25 (commercial-release scope, base `develop`) remains. Stale/superseded PRs #91, #33, and #36 were closed on 2026-10-06 and must not be merged over current `main`.
- **Phase 6 progress:** **100٪ DONE / CLOSED**. **Phase 7:** **INTERNAL ENGINEERING 100٪ / EXTERNAL LAUNCH GATES OPEN**. P7-A/P7-F are closed; Legacy visibility bypass is merged in PR #94; account deletion in PR #95; P7-H commercial policy in PR #97; and post-audit security/Production alignment in PR #100 with CI #624 = **SUCCESS 66/66**. Production is at **33 completed migrations** and the exact merge deployment is READY. No internal implementation package remains open. Remaining work is external dependency closure and final integrated launch verification.
- **P6-A baseline evidence:** `pnpm mobile:typecheck` PASS; Expo public config PASS; Expo Doctor 21/21 PASS; EAS account authentication available; EAS project linkage is not configured and is intentionally deferred beyond P6-A.
- **P6-A design/plan:** `docs/superpowers/specs/2026-10-04-p6a-mobile-auth-api-foundation-design.md` and `docs/superpowers/plans/2026-10-04-p6a-mobile-auth-api-foundation.md`.
- **P6-A ownership/locks:** ChatGPT owns the new mobile-auth module/routes, `tests/mobile/p6a-*`, and directly related `apps/mobile` auth/API files on branch `ai/phase-6-p6a-mobile-auth-foundation`. Do not alter web auth semantics except through covered reusable primitives.
- **P6-A Task 1:** DONE locally. RED failed on missing module; GREEN `tests/mobile/p6a-mobile-token.test.ts` = 6/6 PASS. Focused ESLint PASS. Full TypeScript PASS after local non-production `prisma generate`; generated Prisma output was restored and is not part of the task. Mobile tokens use distinct issuer/audience, CUSTOMER-only role and strict Bearer parsing.
- **P6-A Task 2:** DONE locally. RED failed on missing mobile auth routes; GREEN P6-A token/API suite = 2 files / 15 tests PASS. Web password/provider-login regressions = 2 files / 3 tests PASS. Focused ESLint and `git diff --check` PASS. Full TypeScript PASS after local non-production `prisma generate`; generated output restored. Login uses `mobile:<normalized-email>` rate-limit isolation; ADMIN receives generic invalid credentials and no mobile token; `/me` builds an explicit safe projection.
- **P6-A Task 3:** DONE locally. `expo-secure-store@~57.0.4` installed for Expo SDK 57. Client contract = 7/7 PASS; `pnpm mobile:typecheck` PASS; Expo Doctor = 21/21 PASS; Expo public config PASS; `git diff --check` PASS. `EXPO_PUBLIC_API_BASE_URL` fails closed for missing/relative/non-http/credentialed/query/hash values; client is restricted to `/api/mobile/v1/*`, uses `credentials: omit`, and adds only explicit Bearer auth. SecureStore persists only `haramain_mobile_access_token`.
- **P6-A Task 4:** DONE locally. RED UI contract = 5/5 expected failures before implementation; GREEN full P6-A suite = 4 files / 27 tests PASS. Mobile TypeScript PASS; Expo Doctor 21/21 PASS; Expo public config PASS; `git diff --check` PASS. The app now restores customer session via `/api/mobile/v1/auth/me`, clears SecureStore only on rejected 401 sessions, supports Arabic/RTL login/register/account/logout, and exposes no ADMIN/provider mobile UI. `expo lint` is not currently configured for the nested mobile source and reports the directory as ignored; no ESLint-scope change was made because it is outside P6-A.
- **P6-A Task 5:** LOCAL QA COMPLETE except connected full-suite DB gates. Final focused P6-A + mutation protection = 5 files / 33 tests PASS. Root `pnpm lint` PASS. Mobile TypeScript PASS; Expo Doctor 21/21 PASS; Expo public config PASS. Metro clean-cache reached `Waiting on http://localhost:8081` and was terminated. Root `pnpm build` PASS with generated Prisma + TypeScript + all 82 static pages and mobile v1 API routes. Whole-branch review found no committed secrets, no ADMIN/provider mobile UI/session, no cookie/CSRF weakening of web routes, and no payment/refund/payout activation. Full local `pnpm test` cannot be credited because DB-required suites need a real PostgreSQL URL; a placeholder produced only DB-auth failures, and with DATABASE_URL absent those suites fail at import. One genuine integration finding—the global mutation security gate rejecting native POST routes—was fixed with an exact two-route native-auth allowlist plus verification-first assertions; focused security is now green. A test-only TypeScript `unknown` narrowing issue found by build was also fixed. Tracked generated Prisma remains restored/unmodified; exact-head GitHub CI/PostgreSQL 17 is the full-suite closure authority.
- **P6-A Task 6 remote start:** Draft PR #71 opened from `ai/phase-6-p6a-mobile-auth-foundation`. Candidate `65a45599e29ff4259ec1d8d88ef4a43948b48c5e` produced GitHub CI #537 and Vercel deployment `dpl_DdwAoqhK9vk4Q6eRkjEabCCzgjmU` READY. A protected Preview root smoke exposed a pre-existing environment-scope mismatch: runtime P2021 because `FeaturedOffer` was absent in the fallback Preview database. No P6-A code path caused the query. Existing sensitive Preview env metadata `DATABASE_URL`, `AUTH_SECRET`, and `MFA_ENCRYPTION_KEY` was moved from the closed P5-E branch to P6-A by changing only `gitBranch`/target; values were neither decrypted nor resent. Unresolved GitHub review threads = 0; Vercel toolbar threads = 0.
- **P6-A closure evidence:** implementation head `fa2cd9ed0aa55ca9378c31f33ca65e3994023c20`; GitHub CI #538 / run `37185594869` = SUCCESS on the exact head; Git Vercel Preview `dpl_3mmvi5strt9tnH5L1FjjcAv7og4e` = READY on the same SHA. Root smoke = HTTP 200; `/api/mobile/v1/auth/me` without token = 401; malformed login/register inputs = 400 without fixture mutation. Preview-to-Supabase-Test binding = PASS using a temporary published marker visible through Preview; Test cleanup returned zero and Production has no current `EditorialContent` table. Runtime error/fatal logs = none; GitHub review threads = zero; Vercel toolbar threads = zero; no Production mutation and no external payment/refund/bank/payout activation. P6-A delivered customer-only mobile bearer auth, dedicated mobile v1 login/register/me APIs, SecureStore token persistence, fail-closed API configuration, Arabic/RTL auth/account screens, and no ADMIN/provider mobile access.
- **P6-A final merge:** PR #71 squash-merged to `main` at `188e326ceb4b0e0f630b535af2a77c3f6f1187c3` after final closeout head `c8a2c21a83e00611693fb27696bee623bd9ddf4a` passed GitHub CI #539 and exact-head Vercel Preview `dpl_DuG2mdhW3dhHqiP5Zce96LrQzq6n` READY.
- **P6-B design/plan:** `docs/superpowers/specs/2026-10-04-p6b-mobile-discovery-details-design.md` and `docs/superpowers/plans/2026-10-04-p6b-mobile-discovery-details.md`.
- **P6-B ownership/locks:** ChatGPT owns new `/api/mobile/v1/discovery/*`, `tests/mobile/p6b-*`, and directly related `apps/mobile` discovery files on branch `ai/phase-6-p6b-mobile-discovery-details`. Existing web discovery parsers/read-models remain the authoritative truth and must not be duplicated.
- **P6-B Task 1:** DONE locally. Four Mobile v1 list adapters reuse the existing public discovery GET handlers directly, so query parsing, repeated-value semantics, campaign `hajj/umrah` validation, safe 400/500 mapping, cache headers and authoritative read models stay single-sourced. Focused Task 1 + mutation security = 2 files / 11 tests PASS; full TypeScript PASS after local non-production Prisma generate; generated Prisma output restored; `git diff --check` PASS.
- **P6-B Task 2:** DONE locally. Four Mobile v1 detail adapters call the existing public stay/transport/campaign/package detail read models only, validate selections with existing query parsers, return unified 404 for invisible/unknown services, preserve safe 400/500 mapping and public cache headers, and contain no direct Prisma/internal-provider imports. Focused detail + web regressions + mutation security = 6 files / 24 tests PASS; full TypeScript PASS after local non-production Prisma generate; generated Prisma output restored; `git diff --check` PASS.
- **P6-B Task 3:** DONE locally. Mobile discovery types cover list/detail contracts for stays, transport, Hajj/Umrah campaigns and packages. Query serialization omits empty values, preserves repeated `componentKinds`, forwards opaque cursor values unchanged after URL decoding, and exposes no nearest-me/customer-coordinate inputs or external URLs. All discovery network calls use the existing `mobileApiRequest` transport anonymously. Focused client tests = 5/5 PASS; Mobile TypeScript PASS; `git diff --check` PASS. Two unused Expo Starter `app-tabs` components referencing the removed `/explore` route and external Expo Docs were deleted after they became the only Mobile TypeScript failure; no imports referenced them.
- **P6-B Task 4:** DONE locally. Mobile home now exposes stays, transport, Hajj/Umrah and comprehensive trips while preserving P6-A account/login state. `/discover/[kind]` supports anonymous browsing, core family filters, server-supported sorts and append pagination using authoritative `nextCursor`; Arabic loading/error/empty states are present and no compare/map/nearest-me/token scope was added. UI/client verification = 2 files / 10 tests PASS; Mobile TypeScript PASS after official Expo Router typed-route regeneration via temporary Metro on port 8082; Expo Doctor 21/21 PASS; Expo public config PASS; `git diff --check` PASS; generated Prisma restored.
- **P6-B Task 5:** DONE locally and committed at `f317e84`. Results preserve stay/transport/campaign/package selection into `/service/[kind]/[id]`; details render authoritative public price/availability/provider-safe data, stay units, transport windows, campaign program days, and package components. Unknown/invisible services use a safe not-found state. The “متابعة الحجز” affordance is disabled and performs no booking/payment mutation. Focused P6-B detail/UI/client + P6-A UI/client regressions = 5 files / 28 tests PASS; Mobile TypeScript PASS; Expo config PASS; Expo Doctor 21/21 PASS.
- **P6-B Task 6 / closure evidence:** DONE for implementation head `56afb263278676980269a6dc39b0936e63fe1fd7`. Focused P6-B + P6-A + web discovery + mutation security = 16 files / 90 tests PASS; root ESLint PASS; Metro clean-cache PASS/stopped; production build PASS with 86 routes. Full local Vitest with deliberate invalid PostgreSQL placeholder produced 1240 PASS / 16 FAIL / 14 SKIP; 15 failures were DB-auth-only and one was the pre-existing permission-registry baseline mismatch. Exact-head GitHub CI #540 / run `37191957326` = SUCCESS, including connected PostgreSQL/full tests/build/mobile/browser/E2E gates. Branch-scoped Preview `DATABASE_URL`/`AUTH_SECRET`/`MFA_ENCRYPTION_KEY` metadata moved from P6-A to P6-B without decrypting values; redeploy `dpl_LLZCg9RPrkg4GNQ1aurBLybNS6gv` = READY on the same SHA. Preview smoke: root + four list APIs 200, invalid campaign kind 400, unknown stay detail 404, read-only/no fixtures. Runtime error/fatal = none; GitHub review threads = zero; Vercel toolbar threads = zero; no Production mutation or external money activation.
- **P6-B final merge:** PR #72 squash-merged to `main` at `26cbef27e63e75bbb56db0408695e3042d1e4559` after closeout head `69285e26c557bbb6be0a4a993e97db54f40c2081` passed GitHub CI #541 and exact-head Vercel Preview `dpl_9ccSi94BW6HJzXrmRuBiRfY3TiS8` READY. Final read-only smoke: root + stays/transport/campaigns/packages = 200, invalid campaign kind = 400, unknown stay detail = 404; runtime error/fatal = none; review/toolbar threads = zero.
- **P6-C design/plan:** `docs/superpowers/specs/2026-10-04-p6c-mobile-booking-availability-design.md` and `docs/superpowers/plans/2026-10-04-p6c-mobile-booking-availability.md`. Baseline Phase 6 = 55٪; P6-C carries 15 points and may move Phase 6 to 70٪ only after exact-head closure.
- **P6-C boundaries:** CUSTOMER Mobile bearer only; reuse current booking availability/review/create/idempotency truth; no client-owned price/capacity/user/provider authority; no ADMIN/provider native booking; no external payment/refund/bank/payout activation.
- **P6-C Task 1:** DONE locally. `parseBookingContext` now reuses the exact signed web booking-context schema without changing web JWT semantics; reusable Mobile CUSTOMER protection derives identity/customerType from the verified P6-A bearer plus current persisted CUSTOMER role. `POST /api/mobile/v1/booking/review` delegates all four service families to `resolveBookingReview`, returns safe review failures, is `no-store`, and performs no booking/allocation/payment mutation. RED first failed on the missing route; GREEN focused = 9/9 PASS. P6-A/P6-B/P3-E/mutation regressions = 13 files / 83 tests PASS. Full TypeScript PASS after local Prisma generate; generated Prisma restored; `git diff --check` PASS.
- **P6-C Task 2:** DONE locally. Authenticated Mobile GET adapters now expose stay and transport booking availability using the existing authoritative availability modules. `getPackageBookingOptions` validates the current ACTIVE/APPROVED package composition, parses existing component selectionConfig, intersects public-detail eligible stay units/transport windows with booking availability, exposes only safe component ids/options, and treats campaign components as fixed after current public-campaign validation. Focused Task 2 = 7/7 PASS; combined P6-C/P6-A/P6-B/P3-E/security = 9 files / 65 tests PASS; full TypeScript PASS after Prisma generate; generated Prisma restored; `git diff --check` PASS.
- **P6-C Task 3:** DONE locally. Strict booking-create schemas and dispatch moved into shared `src/modules/bookings/customer-create.ts`; the existing web `/api/bookings` still keeps CSRF/Trusted Origin/session protection while using the shared contract, and new `POST /api/mobile/v1/bookings` derives CUSTOMER identity only from the Mobile bearer. All source kinds delegate to existing atomic/idempotent creators; success returns stable reference/lifecycle/hold plus read-only `getCustomerPaymentState`, with no checkout/provider/payment mutation imports. A legacy static P3-E idempotency wiring test was correctly updated to follow the shared module instead of the old route-local schema. Focused/booking/security regressions = 10 files / 70 tests PASS; full TypeScript PASS after Prisma generate; generated Prisma restored; `git diff --check` PASS.
- **P6-C Task 4:** DONE locally. Added typed Mobile booking contracts plus SecureStore-backed protected booking client for stay/transport availability, package component options, server review and idempotent create. Every protected call uses the existing `mobileApiRequest` (`credentials: omit`) and loads only the P6-A access token; no cookie/CSRF path, user/provider authority, external URL or money-provider code is present. The server review remains the sole source of total/currency/pricingToken; the caller holds one idempotency key across retries. Focused P6-C client = 6/6 PASS; P6-C API + P6-A/P6-B client regressions = 6 files / 47 tests PASS; Mobile TypeScript PASS; `git diff --check` PASS.
- **P6-C Task 5:** DONE locally. Added the Arabic/RTL native booking selection → server review → idempotent create → truthful success flow for stays, transport, Hajj/Umrah campaigns, and comprehensive packages. Signed-out customers are routed through P6-A auth with a bounded internal-only booking return path; stay/transport/package choices come from protected server availability/options; campaign type/capacity comes from the public detail; review total/currency/pricingToken are server-authoritative; duplicate submit is disabled and one idempotency key is retained across retry; success shows booking reference/lifecycle and explicitly does not start payment. Also fixed package review for valid campaign-only packages with an explicit empty component selection. Focused Task 5 + P6-A/P6-B/API/client regressions = 6 files / 45 tests PASS; Mobile TypeScript PASS; git diff --check PASS.
- **P6-C Task 6 / closure evidence:** DONE for candidate implementation head `39fd66985074d6f3cc5205348d4c00cc3c49f49f`. Expanded P6-A/P6-B/P6-C + P3-E + mutation/security verification = 27 files / 157 tests PASS; targeted campaign-only package hardening plus P6-C review/options/create/UI = 5 files / 45 tests PASS; root ESLint PASS; Mobile TypeScript PASS; Expo public config PASS; Expo Doctor 21/21 PASS; Metro clean-cache PASS/stopped; production `next build --webpack` completed with 88/88 static pages. Exact-head GitHub CI #542 / run `37199205684` = SUCCESS. Vercel Preview redeploy `dpl_5cqVmKG6DmGw7bVBanbpwmA4bsnC` = READY on the same SHA after branch-scoped Test metadata for `DATABASE_URL`, `AUTH_SECRET`, `MFA_ENCRYPTION_KEY` and `BOOKING_HOLD_MINUTES` moved to P6-C without reading secret values. Authenticated Mobile v1 Preview smoke against Supabase Test proved registration → stay availability → authoritative review (`800 SAR`) → create → same-key retry returning the same reference; lifecycle remained `HOLDING`, PaymentAttempt/Refund = 0, both stay inventory rows decremented exactly once from 4 to 3, and deterministic cleanup returned every temporary Test fixture to zero. Runtime error/fatal = none; GitHub review threads = zero; Vercel toolbar threads = zero; Production unchanged; no external money activation. Phase 6 therefore earns 15 points and moves **55٪ → 70٪**.
- **P6-C final merge:** PR #73 was squash-merged to `main` at `cfa47994b782bbf43ba53575b251f34bc7ac9d4d`. Exact P6-C closeout head `c6c5ae22e4d5f82ac2289caea3d99ed30d5a19ad` passed GitHub CI #543 and Vercel Preview `dpl_6XZ4YYcJhKoJBU9WrqpFJW8MHABU` READY with no runtime error/fatal logs.
- **P6-C post-merge hardening closure:** post-merge Codex findings were fixed on `ai/phase-6-p6c-post-merge-hardening`. Final head `1b384566966570594242ac0b478350665a6e08a2` passed GitHub CI #549 / run `37211084947` including full test/build/mobile/browser/PostgreSQL/E2E/provider/security gates; exact-head Preview `dpl_4G6GJqHnxgyQ1xqPAG1aikmyrx39` was READY with no error/fatal logs or toolbar threads; all eight GitHub review threads were resolved; fresh Codex review reported no major/actionable issues. PR #74 was squash-merged to `main` at `714dde8fd2008eac9647668b4119d3f64b5cca24`; Production deployment `dpl_GhcaJndkwSstmSvWvoSN62CkMJTH` is READY and Production runtime error/fatal logs are empty.
- **P6-C hardening Test cleanliness:** Supabase Test prefix `p6c_smoke_20261004*` verified zero for users/providers/accommodations/units/windows/prices/idempotency; Production data was not mutated by the hardening QA.
- **P6-D design/plan:** `docs/superpowers/specs/2026-10-04-p6d-mobile-my-trips-account-design.md` and `docs/superpowers/plans/2026-10-04-p6d-mobile-my-trips-account.md`. Weight = 10 points; Phase 6 remains 70٪ until exact-head P6-D closure, then may move to 80٪.
- **P6-D boundaries:** CUSTOMER bearer only; reuse P3-F customer-trip projection/query and P4-B read projections; current/history filtering is server-side before pagination; account basics reuse P6-A `/auth/me`; no profile mutation, cancellation/refund execution, checkout/payment creation, payout/bank action, repricing, or booking modification.
- **P6-D Task 1:** DONE locally. Added server-side `current|history` predicates to the shared P3-F trip query without changing existing web search parsing; new protected `GET /api/mobile/v1/trips` and `GET /api/mobile/v1/trips/[bookingId]` derive ownership only from the P6-A CUSTOMER bearer, reject unknown/malformed query keys, keep unknown/cross-customer detail as the same 404, use `no-store`, and expose only a dedicated mobile-safe serializer that removes providerStatus/internal payment/refund/cancellation ids and serializes dates. RED first failed on missing routes; GREEN Task 1 + P3-F query = 2 files / 11 tests PASS. Expanded P3-F + P6-A + mutation-security + P6-D = 13 files / 73 tests PASS; Mobile TypeScript PASS; Root TypeScript PASS after temporary Prisma generate/restore; focused ESLint PASS; `git diff --check` PASS.
- **P6-D Task 2:** DONE locally. Added typed Mobile trip/list/detail contracts and a SecureStore-bearer trips client that only calls `/api/mobile/v1/trips*` through the existing `mobileApiRequest`; list query encoding preserves opaque cursors and validates bounded scope/source/cursor values, while detail validates/encodes only a bounded booking id. Added trips-only internal return builders/sanitizers and one shared auth return sanitizer that delegates to the existing P6-C booking sanitizer plus the new P6-D trips sanitizer; login/register now use the shared sanitizer, so booking return behavior is preserved and no external/arbitrary route is admitted. RED first failed on missing Task 2 modules; GREEN P6-D client + P6-C/P6-A regressions = 4 files / 27 tests PASS; Mobile TypeScript PASS; `git diff --check` PASS.
- **P6-D Task 3:** DONE locally. Added authenticated Arabic/RTL `/trips` with server-backed `current|history` and source-family filters, first-page reload before pagination, opaque `nextCursor` append loading, explicit loading/error/empty states, owner-scoped detail navigation, and booking-snapshot totals formatted through the existing minor-unit currency formatter. A 401 clears stale auth and returns through bounded `/trips` login state. Authenticated home and account now expose «رحلتي» while preserving account basics/logout. RED first failed because the native route/navigation did not exist; GREEN P6-D UI/API/client + P6-A/P6-C regressions = 5 files / 35 tests PASS; Mobile TypeScript PASS; `git diff --check` PASS.
- **P6-D Task 4:** DONE locally. Added protected Arabic/RTL `/trips/[bookingId]` detail for accommodation, transport, Hajj/Umrah campaigns and packages. The screen renders booking-snapshot total, lifecycle/fulfillment truth, source-specific booked details, package components, factual timeline, safe stored payment state, and cancellation/refund projection using the shared minor-unit formatter. It contains no checkout/cancellation/refund/payment mutation controls. Missing/cross-customer detail shares the same safe 404 state; 401 clears stale auth and returns through bounded `buildTripsReturnTo(bookingId)`. RED first failed because the native detail route did not exist; GREEN P6-D detail/client/API + P3-F detail + P6-A/P6-C UI regressions = 6 files / 43 tests PASS; Mobile TypeScript PASS; `git diff --check` PASS.
- **P6-D Task 5 local gate:** PASS pending remote closure. Targeted P6-D/P3-F/P4-B/P6-A/P6-C/security regressions produced 28 files / 167 tests PASS, with the one P4-B domain suite initially blocked only because DATABASE_URL was absent at import; rerun with the non-production .env.example URL = 1 file / 6 tests PASS, for 173 passing targeted tests total. Mobile TypeScript PASS; Root TypeScript PASS after temporary Prisma generation and restore; root ESLint PASS; git diff --check PASS; Expo public config PASS; Expo Doctor 21/21 PASS; Metro clean-cache reached ready on isolated port 8096 and was stopped; production webpack build PASS including TypeScript and 89/89 static pages. Whole-branch scan found no external payment/refund/cancellation/payout/bank mutator calls in the P6-D diff; Mobile trip APIs derive owner only from verified CUSTOMER bearer, detail keeps non-enumerating 404, list filtering occurs server-side before pagination, historical totals come from booking snapshots, and the Mobile serializer strips providerStatus/internal financial ids.
- **P6-D first remote gate:** initial exact head `2a49d4ccb984264ec61745dfa2c328f9a351b402` passed GitHub CI #550 and exact-head Vercel Preview became READY on the branch-scoped Test environment, but Codex reported two P2 correctness findings: stale list/load-more responses could overwrite a newer filter selection, and non-2xx Mobile trips responses were missing `Cache-Control: no-store`.
- **P6-D Codex P2 fixes:** DONE locally. The native trips list now uses a request-generation guard that is invalidated immediately on scope/source changes and checked before list/pagination results, errors and loading state can commit. Mobile trip list/detail routes now use one `mobileTripsJson` helper so 200/400/401/404/500 responses all carry `Cache-Control: no-store`. Focused P6-D/P3-F verification = 5 files / 35 tests PASS; Mobile TypeScript PASS; Root TypeScript PASS after temporary Prisma generate/restore; focused ESLint = 0 errors; `git diff --check` PASS.
- **P6-D final closure:** exact head `74075c5976cc551fb239aeee2789267c183d77d9` passed GitHub CI #551 / run `37216175771`; exact-head Preview `dpl_6rRWC9x7wjN8Cjbgm1pZVwHm68Ww` was READY on branch-scoped Test env, runtime error/fatal = zero, Vercel toolbar threads = zero, both Codex P2 threads were resolved, and a fresh Codex review found no major/actionable issues. Authenticated Preview smoke was attempted but blocked by the execution channel's Bearer-token protection plus Vercel Authentication; the P6-D spec explicitly allowed authenticated smoke “where practical”, so closure used compensating exact-head CI/API owner-isolation/404 tests, clean Preview/runtime evidence and Test cleanup proof. Test prefix `p6d_smoke_20261004_*` remained zero for users/bookings/payment attempts/cancellations/refunds/idempotency. PR #75 squash-merged to `main` at `c3e076dbb229cf909ccf843868c1a52403f64caf`; Production deployment `dpl_CfATwkvqSgVQ5xB6VvUhba4RM4hB` is READY with no runtime errors. Phase 6 moves **70٪ → 80٪**.
- **P6-E design/plan:** `docs/superpowers/specs/2026-10-04-p6e-native-ux-deep-links-notifications-design.md` and `docs/superpowers/plans/2026-10-04-p6e-native-ux-deep-links-notifications.md`. Verified baseline: `haramainjourney` scheme + `expo-linking` exist; no `expo-notifications`, notification listener, deep-link sanitizer or native-intent hook exists. P6-E explicitly defers Universal/App Links, EAS project linkage/builds, Expo push token/provider selection, backend token registration and store publication. Native token foundation is user-triggered, physical-device-only and memory-only.
- **P6-E boundaries:** external/native intent allowlist is home/discovery/service/trips/account only; booking/auth/admin/provider paths and all external/query/fragment inputs are denied. Notification taps consume only a sanitized internal `data.path`; no notification may trigger financial or booking mutation.
- **P6-E Task 1:** DONE locally. Added one pure native-destination sanitizer for the existing `haramainjourney` scheme and relative Expo Router system paths. Only home, discovery, service detail, trips and account route families are admitted; external/protocol-relative/unknown schemes, credentials, query/fragment, malformed encoding, traversal/unsafe ids, booking/auth/admin/provider paths are denied. Expo Router `+native-intent.tsx` delegates only to this sanitizer and routes invalid inputs to a non-sensitive fallback handled by an Arabic `+not-found.tsx` recovery screen. RED first failed on missing files; GREEN = 2 files / 55 tests PASS; Mobile TypeScript PASS; `git diff --check` PASS.
- **P6-E Task 2:** DONE locally. Installed Expo-SDK-compatible `expo-notifications@57.0.21` and added only its config plugin; no EAS projectId, Universal/App Links or provider credentials were added. Notification permission state is read on provider initialization without requesting permission. The explicit account action is the only request path. Android prepares the default channel before permission/token readiness; supported physical Android/iOS devices use native `getDevicePushTokenAsync()` only after grant. The raw native token is held only inside a private in-process controller closure; ordinary state/UI exposes only `permission` + `tokenReady`. Simulator/web/unsupported cases fail closed to unavailable. No `getExpoPushTokenAsync`, SecureStore/AsyncStorage persistence, network send or token logging exists. Account shows truthful Arabic permission/readiness UI. RED first failed on missing notification module; final P6-E + P6-A/P6-D UI regression gate = 5 files / 81 tests PASS; Expo public config PASS; Mobile TypeScript PASS; `git diff --check` PASS.
- **P6-E Task 3:** DONE locally. Added a provider-neutral notification navigation core that reads only string `data.path`, reuses the exact P6-E native deep-link sanitizer, and ignores unsafe/mutable/auth/privileged destinations. A bounded response-identifier deduper prevents duplicate navigation while capping in-process memory. The root notification bridge handles both `getLastNotificationResponse()` cold-start state and live `addNotificationResponseReceivedListener` taps, clears the consumed cold-start response, and routes only the sanitized destination. It contains no permission request, token access or booking/payment/refund/cancel mutation path. RED first failed on missing navigation modules; GREEN P6-E Task 1/2/3 = 4 files / 81 tests PASS; Mobile TypeScript PASS; `git diff --check` PASS.
- **P6-E Task 4:** DONE locally. Root Stack now keeps the existing architecture while applying stable ivory content background, gestures enabled and platform-default animation; no Tabs/Drawer/navigation rewrite was introduced. Full Mobile P6-A/P6-B/P6-C/P6-D/P6-E regression set = 22 files / 209 tests PASS; Mobile TypeScript PASS; `git diff --check` PASS.
- **P6-E Task 5 local gate:** PASS pending remote closure. Full Mobile P6-A/P6-B/P6-C/P6-D/P6-E regression set = 22 files / 209 tests PASS. Root TypeScript PASS after temporary Prisma generation/restore; root ESLint PASS; Mobile TypeScript PASS; `git diff --check` PASS. Expo public config PASS; Expo Doctor 21/21 PASS; Metro clean-cache reached `Waiting on http://localhost:8097` and was stopped; production webpack build PASS including TypeScript and 89/89 static pages. Whole-branch notification/privacy scan is clean: no Expo push token, no SecureStore/AsyncStorage persistence, no token/network/logging path, no EAS projectId, Universal/App Links, provider credentials, or external payment/refund/cancel/payout/bank activation.
- **P6-E first remote review:** initial candidate `0a204d64e738e4730b218268ce42458404d22094` passed GitHub CI #552 and exact-head Vercel Preview on the branch-scoped Test environment, with zero runtime error/fatal and zero Vercel toolbar threads, but Codex reported 1 P1 + 4 P2 actionable findings: web notification-response bridge availability, runtime platform detection, preserving granted permission when token lookup fails, account vertical overflow, and raw custom-scheme traversal normalization.
- **P6-E Codex fixes:** DONE locally. Notification response APIs are now gated to Android/iOS before any Expo notification-response call (P1). Runtime platform uses `Platform.OS` while `Device.isDevice` is retained only for simulator/physical-device detection. Token lookup failures after a known grant now preserve `permission: "granted"` with `tokenReady: false`. Account content is vertically scrollable with a flex-growing content container. Raw literal/percent-encoded dot-segment traversal is rejected before WHATWG URL normalization. Focused finding gate = 6 files / 104 tests PASS; full P6-A→P6-E gate = 22 files / 215 tests PASS; Mobile TypeScript PASS; Root TypeScript/ESLint PASS after temporary Prisma generate/restore; `git diff --check` PASS; production webpack build PASS with TypeScript + 89/89 static pages. Expo dependency/config did not change after the exact-head Expo public config + Doctor 21/21 PASS.
- **P6-E remote closure state:** implementation head `9bc3b7c1de5ed3d31611a968d2c2c290b6b05b28` passed GitHub CI #553 / run `37260274504`, exact-head Vercel Preview READY, runtime error/fatal = zero, Vercel toolbar threads = zero, and fresh Codex review reported “Didn't find any major issues.” The subsequent docs-only head `ff5e621591db6561ce523cf6fdddd061ef3a1190` also passed CI #554 and Vercel READY, but its automatic Codex pass surfaced one final P2: malformed native paths with empty interior segments could be normalized by `filter(Boolean)` into approved destinations. That final P2 is now fixed locally by preserving path segments and rejecting any empty interior/trailing segment before allowlist matching. Added regressions cover `/trips//booking-1`, `/service/stays//service-1`, `/discover//stays`, trailing slash and custom-scheme double-segment variants. Focused deep-link/notification contract on exact head `098f001bca590a28f4c142f8a93059e2f49bf177` = 3 files / 89 tests PASS; full P6-A→P6-E on the same head = 22 files / 225 tests PASS; Mobile TypeScript PASS; Root TypeScript/focused ESLint and `git diff --check` PASS. P6-E still delivers only notification/deep-link foundation: no EAS project linkage, Universal/App Links, backend push registration/provider, token persistence/logging/network send, store publication, or external-money activation.
- **Phase 6 accounting:** P6-E earns its 8 points after the verified closure above, moving Phase 6 **80٪ → 88٪**. Remaining work is **P6-F (12٪)** only.
- **Next exact action:** push this documentation-only PR #77 review correction, resolve the remaining PR #77 documentation threads, request a fresh exact-head Codex review, and require exact-head CI #556 successor + Vercel READY + zero runtime/review/toolbar findings. Only then mark PR #77 Ready and merge it to `main`; after merge start P6-F from the new merged main.

### P4-D implementation — LOCAL COMPLETE / REMOTE QA PENDING 2026-10-01
- **Scope delivered locally:** internal settlement eligibility/reservation/lifecycle, payout-instruction lifecycle, provider statements/internal financial documents, admin/provider read models and UI/API surfaces, explicit finance grants + recent-MFA approval step-up, provider isolation, and PostgreSQL release gate. No external payout execution, bank/Tap connectivity, or tax-invoice issuance was activated.
- **Local implementation/review HEAD:** `6d6ba8560c32636ad58c45cde4f7232d297d0e3a`; Task 9 gate commit `084bb6021b4b85fb62423ae4b9b3876215fa680d`.
- **Fresh local verification:** PostgreSQL 17 migrations = no pending; focused P4-D = 15 files / 66 tests PASS before final review hardening; final full suite after Prisma regeneration = **202 files / 1049 tests PASS**; lint PASS; P4-D PostgreSQL gate = `P4D_FINANCE_GATE: PASS` with guarded cleanup; P4-D Playwright acceptance = 1/1 PASS; Mobile TypeScript/Expo/EAS PASS; Expo Doctor = 21/21 PASS.
- **Build evidence:** local production build PASS via `next build --webpack`, including TypeScript and 73 routes. Windows Application Control blocks native SWC/Turbopack on this host, so normal Linux `pnpm build` remains an exact-head CI requirement before closure.
- **Review hardening:** self-review (no independent subagent tool available) found payout settlement lookup/version/already-prepared errors falling through to HTTP 400. TDD reproduced the problem; `6d6ba85` maps missing linked settlement to 404 and stale/already-prepared conflicts to 409. Static review found no new external money execution, tax issuance, provider finance mutation, or build/security bypass; provider finance APIs remain GET-only.
- **Closure status:** **NOT CLOSED**. Phase 4 remains **75%**. Exact-head GitHub CI, Vercel Preview, authenticated Preview smoke, deterministic cleanup, and final remote review/evidence are still required before P4-D may earn its 7 points and move Phase 4 to 82%.

### P4-C implementation — CLOSED 2026-09-29
- **Scope:** internal accounting core only — immutable balanced ledger, commission rules/snapshots, provider payable truth, reconciliation, safe read models/telemetry, and deterministic historical adoption. No payout execution or external gateway activation.
- **Implementation HEAD:** `9c8c2330cb252bc73429430f78c7c37469b5d0ee` before this documentation-only closeout.
- **CI evidence:** GitHub CI **#405** / run `36586693403` = SUCCESS on the exact implementation head, including full tests, P4-C unit/security, PostgreSQL P4-C ledger gate, browser/E2E, provider gates, and release security.
- **Vercel evidence:** exact-head deployment `dpl_9KLkqu2XhkBd69kTWrJK6ZSBM1q8` = READY; root HTTP 200; checked error/fatal runtime logs had no findings.
- **Review hardening:** verified payment truth is required before fulfillment recognition; 0%/100% commission boundaries omit illegal zero-value rows; fulfillment finance writes use a PostgreSQL savepoint so reconciliation cannot leave partial ledger/snapshot/accrual/payable state.
- **Preview DB closure:** active `RehelhAlharamin` aligned P4-A Prisma history without re-running existing DDL, then applied `20260929090000_add_p4c_financial_ledger`. P4-A checksum `5c6168110aa4b8586e2e6114ccf012a42306e757d99a64557fcee8772bb6935d`; P4-C checksum `bf2ad49963d1be81489d61f5c25b299382d1c98aa6f7950bb787cdc74d7e349c`; both active and not rolled back.
- **Security:** RLS enabled on all 7 P4-C tables; direct `anon`/`authenticated` DML absent; ledger guard triggers enabled; guard functions are not SECURITY DEFINER and use `search_path=""`; mutable-function advisor warning absent.
- **Historical adoption:** active Preview had zero bookings/payments/cancellations/terminal fulfillments, so the adoption set was empty and no commission rule or historical financial fact was invented.
- **Live DB smoke:** a transactional 100 SAR balanced posting reached POSTED; posted-ledger mutation, zero entry, unbalanced posting, and currency mismatch were rejected; reconciliation creation succeeded; the transaction was rolled back.
- **Cleanup:** final active Preview counts are zero for CommissionRule, FinancialAllocationSnapshot, LedgerTransaction, LedgerEntry, CommissionAccrual, ProviderPayable, and FinancialReconciliationIssue.
- **Review result:** no remaining Critical or Important findings; no public finance authoring API added.
- **Result:** Phase 4 moved **65٪ → 75٪**. P4-D — Settlements, Payouts & Financial Documents is next as **PLAN REQUIRED / NOT STARTED**. P4-A external activation remains deferred to the final integration gate.

### P4-B implementation — CLOSED 2026-09-28
- **Scope:** platform-owned cancellation/refund lifecycle only; no external payment/refund execution.
- **Implementation HEAD:** `1bb6cbf3e0863f90361f89558643962b9422224c`.
- **CI evidence:** GitHub CI Run #307 / `36453240262` = SUCCESS; P4-B unit/security, Browser acceptance, PostgreSQL Release Gate 4, and E2E P4-B cancellation gate all passed.
- **Preview evidence:** exact-head deployment `dpl_HjKCiHzKiEJwjU8dFtWAJPxsjUSY` = READY. Missing `CANCELLATION_QUOTE_MINUTES` first failed closed with 503; Preview branch config was set to 5 and the same SHA was redeployed.
- **Database alignment:** active Preview DB was missing committed P4-A correlation columns; the additive migration `20260928130000_add_p4a_payment_provider_correlation` was applied after its duplicate-open-attempt guard returned zero conflicts.
- **Authenticated smoke:** full-refund quote = 1200 SAR, cancellation = CANCELLED with Refund REQUESTED 1200 SAR; same-key replay returned the same cancellation; cross-customer and unknown booking both returned non-enumerating 404; zero-refund quote = 0 with no Refund row; both customer detail pages rendered truthful Arabic wording and never claimed provider-completed refund.
- **Cleanup:** temporary users, bookings, attempts, quotes, cancellations, refunds, and allocations all verified at zero leftovers.
- **Final review:** self-review (no subagent tool) found no Critical/Important findings. Deferred Minor: an expired quote requires refreshing/requesting a new quote instead of silent regeneration.
- **External boundary:** no Tap credential/provider refund submission/live charging was enabled.

### P4-A design activation — 2026-09-28
- **Owner:** ChatGPT / CTO
- **Status:** PLAN REVIEW
- **Goal:** connect the existing internal financial lifecycle to a real provider through a provider-neutral adapter and authenticated/idempotent webhook boundary, while remaining fail-closed for Production.
- **Design decisions:** browser return is never payment proof; provider events are trusted only after provider-specific authenticity verification; server-owned amount/currency/hold/ownership remain authoritative; ambiguous or contradictory money state routes to reconciliation.
- **Progress accounting:** 55٪ baseline retained; P4-A carries 15 points only after closure, then P4-B 10, P4-C 10, P4-D 7, P4-E 3.
- **Tests run:** documentation verification only at this stage; no implementation tests claimed.
- **Risks/blockers:** Tap sandbox account/test credentials and Preview webhook configuration remain external prerequisites; production cancellation/refund policy and financial timing values remain separate open production decisions.
- **Next exact action:** implementation-plan review; implementation starts only after explicit plan/execution approval.

### P3-G implementation — CLOSED 2026-09-28
- **Owner:** ChatGPT / CTO
- **Status:** DONE
- **Implementation HEAD:** `6ff9ebd5ef947dc748adf316ffd09c3769bc5d7c`
- **Delivered:** final Phase 3 customer release gate with CI contract protection, Browser acceptance, PostgreSQL/E2E end-to-end release evidence, auth-resume/booking/trips/isolation checks, finance-boundary assertions, deterministic cleanup, and review hardening. No new product schema or Phase 4 behavior was introduced.
- **Verification:** GitHub CI run **#302 SUCCESS** (run id `36404208281`) on exact implementation HEAD. Isolated PostgreSQL migrations, lint, full tests, P3-C/P3-D/P3-E/P3-F/P3-G unit-security contracts, build, Mobile/Expo/EAS/Doctor, browser smoke, P3-E/P3-F/P3-G browser acceptance, P3-B/P3-C/P3-D/P3-E/P3-F gates, **E2E Customer Phase 3 release gate**, Release Gate 4, customer/admin E2E, Provider Portal/Campaign gates, and Release Gate 3 security all completed successfully.
- **Vercel exact-head Preview:** deployment `dpl_6We6KYuVFUJhsHSUK5Bd4XTf3aVN` is **READY** and metadata binds it to `6ff9ebd5ef947dc748adf316ffd09c3769bc5d7c`.
- **Authenticated Preview verification:** exact-head Preview created a real CUSTOMER campaign booking through the anonymous discovery → auth handoff → booking review/create → «رحلتي» flow. Reference `cmul2tm7t000704jp177p4cyj` persisted with quantity 2, total snapshot 2200 SAR, and lifecycle `HOLDING`; owner list/detail matched the booking and exposed no payment/refund/cancellation execution. A second temporary CUSTOMER saw the owner's booking and an unknown booking as HTTP 404 with the same user-facing non-enumerating message.
- **Database proof:** before cleanup there were 2 temporary users and 1 temporary booking, campaign reserved capacity = 2, with `PaymentAttempt=0` and `Refund=0`.
- **Cleanup:** temporary users, booking, idempotency/allocation dependencies, PaymentAttempt, Refund, CampaignPrice, CampaignCapacity, Campaign, ProviderOrganization, and AuthRateLimit rows were all verified at **0**. Temporary local Preview test/config artifacts were also removed and the worktree returned clean before closure docs.
- **Independent review:** the last independent whole-branch review reported **NO CRITICAL OR IMPORTANT FINDINGS** after release-gate hardening for cleanup scoping and evidence trust. Subsequent commits were limited to release-gate evidence normalization for review/trips/isolation/quantity/non-enumerating 404 behavior and are covered by exact-head CI #302.
- **Result:** Phase 3 moved **98٪ → 100٪ DONE**. No Phase 3 package remains. Phase 4 is next in the roadmap but is **not activated** by this closure, and no merge to `main` is implied.

### P3-F implementation — CLOSED 2026-09-28
- **Owner:** ChatGPT / CTO
- **Status:** DONE
- **Implementation HEAD:** `817ebe1e9ef4e499738c1aba0b5987d0ea8cbc9a`
- **Delivered:** customer-owned `/trips` history and `/trips/[bookingId]` detail for ACCOMMODATION/TRANSPORT/CAMPAIGN/PACKAGE; customer-safe historical snapshots; snapshot-first projection with safe legacy fallback; truthful lifecycle timeline/copy; URL-backed filters and cursor pagination; non-enumerating owner-scoped 404; package component privacy; and explicit exclusion of payment/refund/cancellation execution.
- **Verification:** focused P3-F suite **9 files / 36 tests PASS** after the final review fix; TypeScript, ESLint, Prisma validate, and production build PASS locally. GitHub CI run **#295 SUCCESS** (run id `36376609587`) on the exact implementation HEAD.
- **Vercel exact-head Preview:** deployment `dpl_DUZBufVsPQyNNH8u4RiujRHcTC8M` is **READY** and metadata binds it to `817ebe1e9ef4e499738c1aba0b5987d0ea8cbc9a`. Preview-only branch configuration was aligned for `AUTH_SECRET`, `PRICING_TOKEN_SECRET`, and `BOOKING_HOLD_MINUTES=15`; Production was not changed.
- **Authenticated Preview smoke:** a temporary CUSTOMER created a real P3-E campaign booking via `POST /api/bookings = 201`, reference `cmukrq7l9000004jnu7vp46xc`, quantity 2, total snapshot 2200 SAR, lifecycle `HOLDING`. A second temporary CUSTOMER created reference `cmukru5wj000204jnibw3v3ch` for cross-customer isolation. `/trips` contained the owner's campaign and package while excluding the other customer; `?source=PACKAGE` kept only the package; owner detail matched reference/total/lifecycle and displayed the no-payment wording; package detail exposed safe component labels without source IDs; cross-customer and unknown IDs both returned HTTP 404 with the same missing copy; no payment/refund/cancellation action was presented.
- **Database proof:** before cleanup, 2 temporary users and 3 temporary bookings existed; `PaymentAttempt=0` and `Refund=0`.
- **Cleanup:** users, bookings, BookingIdempotency, PaymentAttempt, Refund, campaign, campaign price/capacity, package, provider, and auth-rate-limit fixture rows all verified at **0**.
- **Independent review:** final read-only whole-branch review reported **NO CRITICAL OR IMPORTANT FINDINGS** after fixing the Important legacy-transport issue so mutable live availability-window times are never presented as historical booking facts. Remaining Minor hardening note: cursors are unsigned, but owner scoping prevents cross-customer disclosure.
- **Result:** Phase 3 moved **95٪ → 98٪**. P3-G — Customer Release Gate is next as **PLAN REQUIRED / لم تبدأ**. No merge to `main` and no Phase 4 activation is implied by this closure.

### P3-E implementation — CLOSED 2026-09-26
- **Owner:** ChatGPT / CTO
- **Status:** DONE
- **Implementation HEAD:** `c9d04e3c67766668cc4e48747987ba7e2e698fa0`
- **Delivered:** signed short-lived allowlisted booking context and safe auth return; protected authoritative review; additive campaign/package booking sources; authenticated `customerType` repricing; atomic stay/transport/campaign/comprehensive-trip booking; deterministic inventory/capacity locking; booking idempotency; Arabic review/success UX; and stable P3-F handoff. No real payment, refund, settlement, commission, payout, or financial webhook behavior was activated.
- **Verification:** GitHub CI run **#288 SUCCESS** (run id `36248596765`) on the implementation HEAD; PostgreSQL 17 migrations, lint, full tests, P3-E unit/security, production build, Mobile/Expo/EAS/Doctor, Playwright/Browser smoke, P3-E auth browser acceptance, P3-B/P3-C/P3-D/P3-E PostgreSQL/E2E gates, Release Gate 4, customer/admin E2E, Provider Portal/Campaign, and Release Gate 3 security all PASS. Vercel deployment `dpl_CkXB74RfjBjYybkZkEUaCi4VhsuF` is **READY** and metadata binds it to the same SHA.
- **Exact-head Preview smoke:** the anonymous campaign path reached the `/login` boundary on the same deployment. The authenticated leg reused an unexpired signed CUSTOMER smoke session; its temporary User row had been removed by earlier cleanup, so that single row was recreated solely for this smoke and deleted again afterward. The same campaign then reached protected `/booking/review` and displayed the success state after create.
- **Database proof:** exactly one `CAMPAIGN` booking was created for the smoke, status `APPROVED`, quantity `1`, total snapshot `1200 SAR`; campaign `reservedCapacity=1`; `BookingIdempotency=1`; `PaymentAttempt=0`; `Refund=0`.
- **Cleanup:** after the smoke, booking, idempotency, allocations, user, campaign, price, capacity, provider, PaymentAttempt, and Refund matching the fixture all verified at **0** rows.
- **Independent review:** final read-only review reported **NO CRITICAL OR IMPORTANT FINDINGS** after closing package customer-type pricing/review consistency, BUSINESS_OR_CAMPAIGN review without a public INDIVIDUAL quote, transport `travelDate` enforcement, and campaign-expiry revalidation at create time.
- **Result:** Phase 3 moved **90٪ → 95٪**. P3-F — «رحلتي» is next as **PLAN REQUIRED / لم تبدأ**. No merge to `main` and no Phase 4 activation is implied by this closure.

### P3-D implementation — CLOSED 2026-09-26
- **Owner:** ChatGPT / CTO
- **Status:** DONE
- **Implementation HEAD:** `e98bed6e0de514ae73ce92e964cde2e30f23d3d9`
- **Delivered:** normalized comprehensive-trip domain with ordered accommodation/transport/campaign references; HAJJ_UMRAH provider draft/edit/submit authoring with tenant isolation, ETag, CSRF/Trusted Origin and audit; anonymous live package discovery with strict filters and deterministic 20-item cursor paging; authoritative component re-resolution; truthful single-currency totals and fail-closed mixed currency; aggregate availability/chronology validation; details with ordered component timeline and campaign program days; comparison up to three; retirement of illustrative live offers; and a narrow `/booking` handoff carrying only package id plus passengers. No booking creation or Phase 4 financial mutation was added.
- **Focused evidence:** final P3-D suite **12 files / 36 tests PASS**; `git diff --check` PASS. Earlier full local verification also produced TypeScript, ESLint, and production build exit 0.
- **GitHub CI:** run **#278 SUCCESS** (run id `36214618687`) on exact implementation HEAD: PostgreSQL 17 isolated migrations, lint, full tests, P3-C and P3-D unit/security gates, production build, Mobile TypeScript/Expo/EAS/Doctor, Browser smoke, P3-B/P3-C/P3-D PostgreSQL gates, Release Gate 4 financial lifecycle, customer/admin booking E2E, Provider Portal, Provider Campaign, and Release Gate 3 security all PASS.
- **Vercel exact-head Preview:** `haramain-journey-h6cm78g4q-rehelh.vercel.app` — **READY** on deployment `dpl_sJ6o7cNwZYQDXvKHxBUXKpWkRJ5W` for the same SHA. Exact-head `/packages` returned HTTP 200 with the Arabic live package catalogue. Exact-head Browser acceptance in CI covers the retired `easy-journey` path as not live and proves guest `/booking` reaches the `/login` boundary.
- **PostgreSQL/Supabase alignment:** base migration `20260925150000_add_comprehensive_trips` was rehearsed on `RehelhAlharamin-Test` then applied to active `RehelhAlharamin`; Prisma history matches checksum `25bd7726be08e0dc4ef6774f82156adfe0efbbbdc73947aa1ab15ba567f1f023`. Final review found missing explicit RLS on the new public tables; follow-up migration `20260926031500_harden_p3d_comprehensive_trips` was TDD-pinned, rehearsed on Test, then applied active with checksum `03a41dd7675335aecd95afe06c0a5c702ddb1cd15d81a5a19494b59b51b86d4a`. Final active checks: both P3-D tables have RLS enabled, `anon/authenticated` have no DML, and public application tables without RLS = 0.
- **Cleanup/read-only evidence:** `CUSTOMER_P3D_GATE: PASS` is emitted only after dependency-safe fixture cleanup and zero-prefix assertions; the gate also proves public reads do not change transport availability, campaign reserved capacity, Booking, BookingAllocation, PaymentAttempt, Refund, or package version/timestamps.
- **Independent review:** final exact-head review has **no remaining Critical or Important findings** after fixing the Supabase RLS gap. It verified schema constraints, tenant-scoped writes, cross-provider read-only composition, current source truth, currency/pricing semantics, availability and chronology fail-closed behavior, hidden-id handling, static-content retirement, booking boundary, and absence of P3-E/Phase-4 leakage. Candidate resolution remains batched at 50 rows; future scale can optimize derived projections without introducing an arbitrary cap that would hide valid sorted results.
- **Result:** Phase 3 moved **86٪ → 90٪**. P3-E is next as **PLAN REQUIRED / لم تبدأ**; Draft PR #56 remains unmerged and no merge to `main` is implied by this closure.

### P3-C implementation — CLOSED 2026-09-25
- **Owner:** ChatGPT / CTO
- **Status:** DONE
- **Implementation HEAD:** `7de4672a7c165b057c141088a497d0d8bcb72e75`
- **Delivered:** anonymous Hajj/Umrah discovery with strict server-owned campaign type; passenger-aware price/capacity filters; deterministic cursor pagination; authoritative `CampaignPrice`/`CampaignCapacity` projections; public details with contiguous itinerary validation; same-type comparison up to three; progressive results; and a narrow `/booking` handoff carrying only campaign id, type, and passengers. No booking creation or Phase 4 finance was added.
- **GitHub CI:** run **#271 SUCCESS** (run id `36146315324`) on the exact implementation HEAD: migrations, lint, full tests, P3-C unit/security gate, build, Mobile/Expo/EAS/Doctor, Browser smoke, P3-B gate, `CUSTOMER_P3C_GATE: PASS`, financial lifecycle, booking/admin E2E, provider gates, and Release Gate 3 all PASS.
- **Vercel exact-head Preview:** `haramain-journey-dc9xfm0md-rehelh.vercel.app` — **READY** on deployment `dpl_J6Y8Rnf9moi4UNoSfjWskvaftj6x` for the same SHA.
- **Preview smoke:** exact-head `/hajj` returned HTTP 200 with the expected anonymous Arabic campaign filters. `/umrah` is covered by the same exact-head Browser/E2E CI and may be intercepted by Vercel deployment SSO when fetched out of session. The exact-head browser gate also proves `/booking?...` redirects guests to `/login`.
- **Cleanup:** the P3-C E2E gate deletes its unique `p3c-gate-*` fixtures and proves zero matching rows in `CampaignProgramDay`, `CampaignPrice`, `CampaignCapacity`, `Campaign`, `AuditLog`, `ProviderMembershipPermission`, `ProviderMembership`, `ProviderOrganization`, and `User` before printing `CUSTOMER_P3C_GATE: PASS`. It also proves public reads do not mutate `reservedCapacity` or create `Booking` rows.
- **Independent review:** final review found **no remaining Critical or Important findings** after closing the cleanup-evidence gap. It verified exact Hajj/Umrah isolation, active/approved visibility, authoritative price/capacity arithmetic, itinerary contiguity, cursor/input safety, same-type compare revalidation, provider privacy, and the P3-E booking boundary.
- **Result:** Phase 3 moved **82٪ → 86٪**. P3-D is next as **PLAN REQUIRED / لم تبدأ**; PR #55 remains a draft and no merge to `main` is implied by this closure.

### P3-B implementation — CLOSED 2026-09-25
- **Owner:** ChatGPT / CTO
- **Status:** DONE
- **Implementation HEAD:** `2c73e21e2cbd13bb30a32be1766371e5cf4c5cf9`
- **Delivered:** accommodation/transport discovery schema; verified provider location authoring; bounded public search/cursor contracts; scalable PostgreSQL projections; INDIVIDUAL-only public pricing; verified-only public coordinates and Haram proximity; private nearest-me/route enrichment; progressive 20-item result browsing; public detail pages; optional same-type comparison up to three items; and a 30-night maximum public stay range. No P3-E booking creation/auth resume behavior or Phase 4 finance was added.
- **Focused evidence:** final P3-B suite **16 files / 65 tests PASS**; `git diff --check` PASS.
- **GitHub CI:** run **#265 SUCCESS** on exact implementation HEAD: PostgreSQL 17 migrations, lint, **103 files / 581 tests PASS**, production build, Mobile TypeScript/Expo/EAS/Doctor, Playwright **8/8 PASS**, `CUSTOMER_P3B_GATE: PASS`, Release Gate 4, customer/admin E2E, Provider Portal, Campaign gate, and Release Gate 3 security all PASS.
- **Vercel exact-head Preview:** `haramain-journey-qhc92rcdt-rehelh.vercel.app` — **READY** on the same SHA.
- **Preview smoke:** implementation-lineage smoke proved progressive 20+cursor paging, INDIVIDUAL-only prices, guest/type/passenger filters, details, optional compare, protected `/booking`, graceful route fallback, and private/no-store customer-location requests. Later hardening changes were limited to deterministic duplicate pricing, verified-only coordinates, and the 30-night bound; all are covered by final exact-head CI and focused tests.
- **Cleanup:** prefix `p3b-preview-20260925-1305-2685e1b` returned zero rows across `AvailabilityWindow`, `AccommodationUnit`, `PricePlan`, `Accommodation`, `TransportService`, `AuditLog`, `ProviderMembershipPermission`, `ProviderMembership`, `ProviderOrganization`, and `User`. Price-review fixtures `p3b-review-price-20260925-*` were also deleted and verified absent.
- **Independent review:** final exact-head review reported **no Critical or Important findings** and verified pricing consistency, verified-only public location, bounded date expansion, location privacy, SQL/cursor safety, tenant isolation, Maps graceful failure, booking/auth boundary, and no P3-C/P3-E/Phase 4 leakage.
- **Result:** Phase 3 moved **78٪ → 82٪**. P3-C is next as **PLAN REQUIRED / لم تبدأ**; no merge to `main` is implied by this closure.

### OPS-TOOLING-003 — تحديث سجل الأدوات المركزي
- **Owner:** ChatGPT / CTO
- **Status:** DONE
- **Closed:** 2026-09-23
- **Merged to main:** PR #48
- **Merge commit:** `0da245b76749f2bb88d25d46e082032b1f87b1b3`
- **Goal:** محاذاة `docs/TOOLING-REGISTRY.md` مع الحالة الفعلية للأدوات والربط المحلي والخارجي دون تغيير سلوك التطبيق.
- **Delivered:** تحديث حالات Playwright وSentry وExpo/EAS وVercel وSupabase، وتوثيق إضافات VS Code الفعلية لـFigma/GitHub/ChatGPT/Codex/Roo/OpenCode/Zoo، وتوثيق الأدوات المساندة المتصلة.
- **Verification:** GitHub Actions `verify` على PR #48 = PASS كامل؛ Supabase النشط = 34 جدول RLS / 0 grants مباشرة لـ`anon/authenticated` / 15 migration؛ Supabase Test = `ACTIVE_HEALTHY` لكن schema stale؛ Vercel Preview الحديثة = `READY`.
- **Risks/notes:** لا تغييرات schema أو أسرار أو إعدادات إنتاجية. Test DB لا يعاد بناؤها تلقائيًا قبل مراجعة أثر البيانات. لا يحذف أحد امتدادي OpenCode حتى تحديد الامتداد المستخدم. Sentry وEAS يحتاجان تحقق الحساب/المتغيرات الخارجية قبل وصفهما Release-ready.
### واجهة تسجيل الدخول والتنقل — QA جزئي
- **Owner:** GitHub Copilot / المستخدم كلّف التنفيذ مباشرة.
- **Status:** التعديل محلي ومكتمل؛ لم يُعلن DONE لغياب Git metadata وإعادة تشغيل الاختبار بعد تنظيفه.
- **Delivered:** رابط «رجوع» في `/login` يعيد إلى الصفحة الرئيسية. الشريطان `PublicDiscoveryNav` و`CustomerNav` يعرضان اسم وأيقونة العميل النشط كرابط إلى `/account` فقط، من دون زر تسجيل خروج؛ يبقى زر تسجيل الخروج داخل صفحة `/account`. روابط الدخول/إنشاء الحساب تظهر للزائر أو الجلسة غير الصالحة.
- **Files:** `src/app/login/page.tsx`, `src/app/globals.css`, `src/components/customer-nav-auth.tsx`, `src/components/customer-nav.tsx`, `src/components/customer/public-discovery-nav.tsx`, `tests/customer/public-discovery-ui.test.ts`.
- **Verification:** اختبارات الشريط محدّثة لتؤكد غياب زر الخروج؛ إعادة تشغيل `pnpm exec vitest run tests/customer/public-discovery-ui.test.ts` تخطاها المستخدم في هذه الجلسة. تشخيصات VS Code للمكوّن والاختبار = لا أخطاء. صفحة الحساب ما زالت تستورد وتعرض `LogoutButton`. الاختبار السابق 7/7 PASS كان قبل تعديل اليوم. ESLint السابق PASS؛ فحص `pnpm exec tsc --noEmit` تخطاه المستخدم.
- **Git:** مجلد workspace لا يحتوي `.git`، و`git.exe` غير متاح؛ تعذر التحقق من branch/status/diff أو تسجيل commit.
- **Next:** عند إتاحة checkout يحتوي Git metadata، أعد الاختبار المركز ثم شغّل TypeScript وسجّل الفرع/الحالة قبل الإغلاق النهائي.

### توهج البطاقات والتنبيهات — QA جزئي
- **Owner:** GitHub Copilot / المستخدم كلّف التنفيذ مباشرة.
- **Status:** التنفيذ المحلي مكتمل؛ لم يُعلن DONE لغياب Git metadata وتخطي بوابات تحقق إضافية.
- **Delivered:** ظلال وحدود لونية ناعمة للبطاقات الأساسية ومؤشرات الإدارة، توهج تفاعلي للأزرار الرئيسية، وفئة `.electric-glow` مع `electricPulse` لبطاقات التنبيه فقط عند وجود مهام/تنبيهات فعلية. بطاقة الحساب بيضاء بوهج أخضر، وCTA «أرسل طلباً» بحلقة نبض ذهبية، والشريط الجانبي الإداري بوهج أخضر ورابط نشط مضيء. الحركة تتوقف مع `prefers-reduced-motion`.
- **Files:** `src/app/globals.css`, `src/app/admin/reports/page.tsx`, `src/components/admin/pending-tasks-panel.tsx`, `tests/admin/p5a-dashboard-contract.test.ts`, `tests/admin/p5d-reports-ui-contract.test.ts`, `tests/customer/p3f-trip-list-ui.test.ts`.
- **Verification:** اختبارات تقارير/لوحة الإدارة = **2 ملفات / 10 اختبارات PASS** بعد `.electric-glow`؛ اختبار واجهة العميل `tests/customer/p3f-trip-list-ui.test.ts` = **1 ملف / 6 اختبارات PASS** بعد حلقة CTA والشريط الجانبي. تشخيصات VS Code للملفات TSX/TS المعدلة = لا أخطاء. ESLint وTypeScript لم يُشغّلا بعد تخطي المستخدم للأوامر؛ لم يُشغّل build.
- **Git:** مجلد workspace لا يحتوي `.git`، و`git.exe` غير متاح؛ تعذر التحقق من branch/status/diff أو تسجيل commit.
- **Next:** عند توفر Git metadata، أعد ESLint وTypeScript ثم سجل branch/status قبل الإغلاق النهائي.

## 3) المهام المغلقة
### P3-A — Public Discovery & Unified Search
- **Owner:** ChatGPT / CTO
- **Status:** DONE
- **Closed:** 2026-09-24
- **Branch:** `ai/phase-3-p3a-customer-discovery`
- **Base:** `d204e025a30a80a180de76b7b5890558158db5b5` (Phase 2 closure; stacked while PR #51 remains separate)
- **Implementation HEAD:** `8b40e6fdad11e336ee8375ed4b73c2247ffb00a6`
- **PR:** #52 — `Phase 3 P3-A — Public discovery and unified search` — MERGED to `main`.
- **Delivered:** public Arabic/RTL discovery home with one unified search and specialized routing for stays, transport, Umrah, Hajj, and illustrative comprehensive trips; safe public data boundary; anonymous stays/transport/campaign catalogue routes; package guidance made public; `/booking`, `/trips`, and `/account` remain protected. Campaign price/capacity, real package composition, and Phase 4 financial behavior were not added.
- **Focused evidence:** P3-A regression **6 files / 32 tests PASS**; Task 5 campaign discovery **3 files / 16 tests PASS**; Node `22.23.2` lint PASS; TypeScript PASS after regenerating Prisma Client from the current schema; production build PASS; `git diff --check` PASS; Playwright recognized the 3 new P3-A acceptance tests. Generated Prisma artifacts were restored and are not part of the P3-A diff.
- **GitHub CI:** run **#254 SUCCESS** on exact implementation HEAD `8b40e6f`; Prisma generate, PostgreSQL 17 isolated migrations, lint, full test step, build, Mobile TypeScript/Expo/EAS/Doctor, Playwright browser smoke, Release Gate 4, customer/admin E2E, Provider Portal E2E, Provider Campaign P2-A/P2-B gate, and Release Gate 3 security all PASS.
- **Vercel exact-head Preview:** `haramain-journey-e0i3juczx-rehelh.vercel.app` — **READY** on the same SHA.
- **Anonymous Preview smoke:** Vercel protection was bypassed only through authenticated `vercel curl`; no application session was used. `/`, `/stays`, `/transport`, `/umrah`, `/hajj`, and `/packages` returned HTTP 200 with the expected public content/navigation. `/booking` returned HTTP 307 with `Location: /login`.
- **Cleanup:** no temporary Preview database fixtures were created for P3-A, so database cleanup is N/A; temporary local smoke files were deleted and the worktree returned clean before closure documentation.
- **Result:** Phase 3 moved **75٪ → 78٪**. At P3-A closure time, P3-B had not started; its design and plan were prepared separately on 2026-09-25 with no implementation credit yet.

### P2-G — Release Gate / Security / Preview
- **Owner:** ChatGPT / CTO
- **Status:** DONE
- **Closed:** 2026-09-24
- **Implementation HEAD:** `52e126453959e7982d8fe2983e5a7263a52b6d36`
- **PR:** #51 — `Phase 2 final release gate (P2-G)` — مفتوح كـDraft ولم يتم دمجه.
- **GitHub CI:** run #252 **SUCCESS** على نفس الرأس؛ deterministic install، Prisma generate، PostgreSQL isolated migrations، lint، tests، build، Mobile TypeScript، Expo config، EAS JSON، Expo Doctor، Playwright، Release Gate 4، customer/admin E2E، Provider Portal E2E، Campaign P2-A/P2-B gate، وRelease Gate 3 security كلها PASS.
- **Vercel exact-head Preview:** `haramain-journey-r0v1pr826-rehelh.vercel.app` — READY على نفس SHA.
- **Authenticated Preview smoke:** PASS على `040cf4d` لمسار P2-F (OWNER + مستخدم محدود): Campaign dashboard metrics، الملاحة حسب الصلاحيات، حالات الخدمة العربية، وإخفاء pricing/availability/bookings عند غياب الصلاحية. التغيير اللاحق حتى HEAD النهائي اقتصر على patch versions لحزم Expo/lockfile ولم يغيّر كود بوابة الويب؛ exact-head CI وVercel نجحا بعده.
- **Cleanup:** البادئة `p2g-preview-final-20260924a` عادت بصفر صفوف في users/providers/memberships/services. كما أزيل deployment المساعد المؤقت `haramain-journey-kkldpmh4q-rehelh.vercel.app` وتأكدت إزالته عبر 404.
- **Independent review:** لا actionable bugs في فرق P2-E/P2-F حتى `040cf4d`; إصلاح Expo اللاحق Patch-only ومغطى بالـCI النهائي.
- **Result:** Phase 2 انتقلت **98٪ → 100٪ DONE**. لا توجد حزمة Phase 2 متبقية، ولا يعني هذا الإغلاق merge إلى `main` أو بدء Phase 3.

### P2-F — Unified portal UX and navigation
- **Owner:** ChatGPT / CTO
- **Status:** DONE
- **Closed:** 2026-09-24
- **Implementation commit:** 10676db
- **Result:** permission-aware Provider Portal navigation, Campaign-inclusive dashboard metrics, Arabic service status labels, and permission-gated pricing/availability links.
- **Evidence:** targeted 2 files / 17 tests PASS; broad provider UI regression 9 files / 91 tests PASS; lint PASS; git diff --check PASS. Local TypeScript remains blocked by the inherited stale generated Prisma client because DATABASE_URL is unavailable for generation; final clean remote build belongs to P2-G.

### P2-E — Booking Operations / Fulfillment
- **Owner:** ChatGPT / CTO
- **Status:** DONE
- **Closed:** 2026-09-24
- **Implementation HEAD:** 2b54b42dd467febf7becd7d5eb8e58837c2f059
- **Result:** provider fulfillment for OWNER/ADMIN/MANAGER with STAFF read-only, MFA/CSRF/Trusted Origin, cross-tenant 404, timing/version guards, safe projection, HOLDING/CONFIRMED UI truth, and verified cleanup.
- **Evidence:** exact-head Vercel READY; authenticated Preview smoke PASS; focused 5 files / 34 tests PASS; cleanup prefix p2e-preview-final-20260924c returned zero rows in all tracked temporary tables.

### PHASE1-STAB-001 — تثبيت النسخة الحالية
- **Owner:** ChatGPT / CTO
- **Status:** DONE
- **Closed:** 2026-09-20
- **Branch:** `ai/phase-1-stabilization`
- **PR:** #42 — بانتظار الدمج النهائي بعد توثيق الإغلاق
- **Verified progress:** 100٪
- **Result:** تم تثبيت نسخة الويب الحالية، محاذاة قاعدة Supabase النشطة، تطبيق hardening، نجاح بوابات الجودة والـPreview smoke، وتوثيق مسار استعادة مناسب للخطة الحالية.
- **Acceptance criteria:**
  - [x] مراجعة تشغيل الويب والصفحات الأساسية من طرف إلى طرف عبر Browser smoke والـE2E في CI.
  - [x] مطابقة Supabase النشط مع migrations الحالية حتى `20260920003000_harden_supabase_postgres_only`.
  - [x] التحقق من Vercel Preview على رأس المرحلة — GitHub/Vercel = Ready/PASS.
  - [x] تشغيل بوابات الجودة المناسبة: migration verification/lint/test/build/browser smoke/Release Gates/E2E — PASS.
  - [x] التأكد أن Fixtures / Demo data لا تظهر في production إلا بتفعيل صريح وآمن خارجها.
  - [x] توثيق قرارات ومخاطر المرحلة.
  - [x] تنفيذ live HTTP smoke يدوي على Preview بعد alignment النشط للمسارات `/`, `/login`, `/provider/login` — PASS عبر متصفح المستخدم.
  - [x] توثيق حماية النسخ الاحتياطي/الاستعادة المناسبة للخطة الحالية عبر نسخة تطبيق خارجية يدوية.
- **Audit findings:**
  - Supabase MCP مرتبط بالمشروع النشط `RehelhAlharamin` (`iqpvneklxaneozmtryxf`) على PostgreSQL 17.6.
  - تم تطبيق migrations السبعة المتأخرة بالترتيب على النشط بنجاح حتى `20260920003000_harden_supabase_postgres_only`.
  - تمت مصالحة `_prisma_migrations` إلى 14/14 migration مطبقة ونشطة مع checksums مطابقة للمستودع.
  - بعد hardening على النشط: RLS = `29/29` على جداول التطبيق في `public`، ومنح الجداول المباشرة لـ`anon`/`authenticated` = `0`.
  - Supabase Security Advisor لم يعد يعرض `RLS Disabled in Public`؛ بقيت INFO فقط لعدم وجود RLS policies، وهو متوقع لأن Supabase Data API غير مستخدم وفق ADR-0002.
  - البيانات التشغيلية الأساسية بقيت: 5 مستخدمين، 0 مقدمي خدمات، 3 سجلات سكن، 2 نقل، 0 حجوزات.
  - مشروع الاختبار `RehelhAlharamin-Test` استُخدم كبيئة rehearsal قبل المساس بالنشط.
  - Fixtures الخاصة بالحجوزات ومقدمي الخدمات محكومة بشرط `NODE_ENV !== "production"` مع متغير تفعيل صريح.
  - لوحة Supabase أكدت أن خطة Free لا توفر Scheduled Backups لهذا المشروع.
  - أُنشئت نسخة تطبيق خارجية يدوية في `D:\Backups\RehelhAlharamin-2026-09-20`: `schema.sql` = 65,229 bytes و`data.sql` = 15,975 bytes. ملف `roles.sql` ذو الحجم 0 من محاولة سابقة فاشلة لا يُعد جزءًا صالحًا من النسخة.
  - استُخدم دور مؤقت `backup_ro_20260920` للقراءة فقط مع BYPASSRLS لالتقاط البيانات، ثم أزيلت صلاحياته وحُذف الدور، وتم التحقق أن `role_exists = false`.
  - تم تنظيف المتغيرات السرية المؤقتة محليًا وحذف `D:\Backups\vercel-production.env` مع الإبقاء على مجلد النسخة الصحيحة فقط.
- **Files touched:**
  - `AI-HANDOFF.md`
  - `PROJECT-PROGRESS.md`
  - `docs/implementation/PHASE1-STABILIZATION-PLAN.md`
  - `docs/implementation/PHASE1-AUDIT-2026-09-20.md`
  - `prisma/migrations/20260920003000_harden_supabase_postgres_only/migration.sql`
  - `tests/security/supabase-postgres-only-migration.test.ts`
- **Tests/evidence run:**
  - Supabase Test restore → PASS.
  - Test migration rehearsal لـMFA والدورة المالية → PASS.
  - Test hardening migration → PASS.
  - Test RLS verification → PASS.
  - Test Data API direct grants verification → PASS.
  - Full GitHub Actions CI on Phase 1 branch → PASS، وشمل Prisma generate، migration verification، lint، tests، build، mobile TypeScript/Expo، Playwright browser smoke، Release Gate 4، E2E customer/admin، E2E Provider Portal Phase 2A، وSecurity Release Gate 3.
  - Vercel Preview via GitHub integration → Ready/PASS.
  - Active Supabase seven-migration application → PASS لكل migration.
  - Active `_prisma_migrations` reconciliation → 14 applied active migrations.
  - Active expected-table verification → PASS.
  - Active RLS verification → `29/29` PASS.
  - Active Data API direct table grants for `anon`/`authenticated` → `0` PASS.
  - Active core data preservation → 5 users / 0 providers / 3 accommodations / 2 transport / 0 bookings، بدون تغير عن snapshot السابق.
  - Active Security Advisor → no `RLS Disabled in Public` ERROR; INFO-only `RLS Enabled No Policy` expected.
  - Manual live Preview smoke → `/` PASS، `/login` PASS، `/provider/login` PASS.
  - Manual external application backup → `schema.sql` and `data.sql` created with non-zero sizes; temporary backup role removed and verified absent.
- **Risks/notes:**
  - النسخة اليدوية الحالية تغطي مخطط وبيانات تطبيق `public` وهي baseline مناسبة لمرحلة التثبيت على خطة Free؛ ليست بديلًا عن Scheduled Backups/PITR للإنتاج النهائي. يجب إعادة تقييم backup automation/PITR ضمن مرحلة الإطلاق.

### OPS-PROGRESS-001 — تثبيت خريطة مراحل المشروع ونسب الإنجاز
- **Status:** DONE
- **Merged to main:** PR #41
- **Merge commit:** `decb9bc52c05ef935d57423665935851711131db`
- **Delivered:** `PROJECT-PROGRESS.md` وتحديث `AI-HANDOFF.md`.
- **Result:** أصبح للمشروع مرجع دائم للمراحل السبع والنسب والمرحلة الحالية.

### OPS-AI-002 — تفعيل التوجيه المركزي للوكلاء
- **Status:** DONE
- **Merged to main:** PR #31
- **Merge commit:** `fe71bd1ec1c9e5f9c2ba93f103c65b9872b70fa3`
- **CI:** PASS على الرأس `4f364eecc2cdcc140818b84ee83e5edb87a837da`
- **Vercel Preview:** PASS
- **Delivered:**
  - `.opencode/agents/implementer.md`
  - `.opencode/agents/reviewer.md`
  - `.opencode/agents/qa.md`
  - `.opencode/agents/security.md`
  - تحديث بروتوكول التسليم المركزي
  - `docs/TOOLING-REGISTRY.md`
- **Result:** Codex وOpenCode يعملان فوق نفس `AGENTS.md` و`AI-HANDOFF.md` وGit/PR/CI كمصدر حقيقة مشترك.

### OPS-AI-001 — إنشاء غرفة عمليات متعددة الوكلاء
- **Status:** DONE
- **Merged to main:** PR #30
- **Merge commit:** `3bbbb717a0d5528179c5f4446abee02b432db7dd`
- **CI:** PASS
- **Delivered:** `AGENTS.md`, `AI-HANDOFF.md`, `docs/AI-OPERATIONS.md`, `.github/pull_request_template.md`

### TASK: P7-A-CLOSEOUT — Production Database Alignment & Smoke closure
- Owner: ChatGPT
- Status: REVIEW
- Branch: `ai/phase-7-p7a-production-alignment`
- Goal: close P7-A only after Production alignment, recovery evidence, smoke, and closure documentation are internally consistent.
- Acceptance criteria:
  - [x] Production aligned to 29/29 Prisma migrations with no unhealthy migration rows.
  - [x] Production smoke: `/`, `/login`, `/stays`, web discovery, and mobile discovery return 200.
  - [x] No post-smoke Vercel runtime errors.
  - [x] Pre-mutation data restore verified for all 9 non-empty tables by row count + content hash.
  - [x] Current full-schema DDL restored into an empty Supabase Test schema and normalized structural fingerprints matched for columns, constraints, indexes, RLS, triggers, 37/37 enum labels/order, 5/5 function bodies/execution properties/configuration including `proconfig`, schema/table/sequence/function ACLs, `postgres` default ACLs, and the Supabase-managed `supabase_admin` default-ACL baseline.
  - [x] Temporary Test restore schemas cleaned.
  - [x] Historical P7-A decision: percentage advancement was paused at that time because package weights had not been approved. This measurement model is now superseded by `INTERNAL ENGINEERING 100٪ / EXTERNAL LAUNCH GATES OPEN`.
  - [x] PR #81 exact-head CI / Codex / Vercel all final and green; PR #81 merged to `main@e95f9172d683136ded8196d68d79b7365ec02ebf`.
- Files touched:
  - `AI-HANDOFF.md`
  - `PROJECT-PROGRESS.md`
  - `docs/implementation/PHASE7-RELEASE-AUDIT-2026-10-05.md`
  - `docs/implementation/P7A-PRODUCTION-DATABASE-ALIGNMENT-CLOSURE-2026-10-05.md`
- Tests / verification run:
  - `git diff --check` after whitespace cleanup → PASS.
  - GitHub CI #563 on P7-A gate head → SUCCESS.
  - GitHub CI #564 on initial closure head → SUCCESS, including P7-A migration rehearsal, build, mobile, browser, PostgreSQL and release gates.
  - Vercel Preview on initial closure head → READY.
  - Evidence head `6f9b974b432794b0cadd5677620b61cf0552a783`: GitHub CI #569 → **SUCCESS**; Vercel Preview → **READY**.
  - Empty-schema function verification on that evidence line: **5 / 5 exact match**, including normalized/sorted `proconfig`; fingerprint `888f14d75faa5fc55ed84ab5ba3bf783`; all five guard functions preserve `search_path=""`.
  - ACL recovery verification after that head: schema/table/sequence/function ACL fingerprints match exactly; `postgres` default ACL fingerprint `37223fe3a8195e95f10edf65fb73215d`; Supabase-managed `supabase_admin` baseline fingerprint `40e735847302f014f368f7e320fecaf1` matches across Production/Test.
  - Final closure head `b66a54b4484869369dde57f101d11159fccbb3ca`: CI #570 **SUCCESS**, Vercel Preview **READY**, Codex **no major issues**.
- Merge commit: `e95f9172d683136ded8196d68d79b7365ec02ebf`.
- Risks carried forward:
  - Historical note: package weights were not frozen at P7-A closeout; the weighting/baseline model has since been retired in favor of separating internal engineering completion from external launch gates.
  - Supabase Free plan still has no automatic daily backup/PITR; later launch work must address durable production backup policy.
  - Current Production grants schema `USAGE` and trigger-function `EXECUTE` effectively through `PUBLIC`; table DML for `anon`/`authenticated` remains zero. Later Phase 7 security hardening must decide whether to revoke the inherited PUBLIC privileges.
- Next exact action: P7-A is closed; continue only with the separately locked P7-B observability package.

### TASK: P7-B-OBS-01 — Sentry runtime hardening
- Owner: ChatGPT
- Status: DONE / MERGED
- Branch: `ai/phase-7-p7b-observability-runtime-hardening`
- Base: `main@e95f9172d683136ded8196d68d79b7365ec02ebf`
- Goal: harden the existing Sentry/Next.js integration without activating external monitoring traffic or exposing secrets.
- Entry findings:
  - `@sentry/nextjs@10.75.0` is already installed.
  - client/server/edge initializers are present and use `enabled: Boolean(dsn)` plus `sendDefaultPii: false`.
  - `instrumentation.ts` already exports `captureRequestError`.
  - payment telemetry is allowlisted and excludes sensitive identifiers/raw payloads.
  - no `src/app/global-error.tsx` existed at package entry.
  - Vercel has no Sentry/OTEL/log-specific env metadata; Sentry is currently inactive.
  - current Production deployment inspected: no error/fatal logs in the one-hour window; unresolved toolbar threads = 0.
  - Vercel Node 24.x vs repo Node 22.x is tracked for P7-C, not changed in P7-B.
- Acceptance criteria:
  - [x] Add Arabic/RTL global App Router error boundary that calls `Sentry.captureException(error)` and does not render message/stack/digest.
  - [x] Add P7-B runtime contract tests for DSN fail-closed behavior, PII policy, request/router hooks, global capture, SDK pin and payment telemetry privacy.
  - [x] Reject partial Sentry build credential trio and configure source-map upload hardening only when the full trio exists.
  - [x] Focused tests/lint/TypeScript/build pass on generated Prisma client.
  - [x] Exact-head CI #571 PASS.
  - [x] Exact-head Vercel Preview READY.
  - [x] Exact-head Codex review clean — no major issues.
  - [x] Task 1 merged as PR #82 to `main@ab1d2a21975341c40fd6d9be0579b3bedcedb6cb`.
  - [ ] External Sentry project/DSN/source-map credentials connected and controlled event delivery verified before P7-B closure.
- Files currently owned:
  - `src/app/global-error.tsx`
  - `next.config.ts`
  - root `instrumentation*.ts` / `sentry.*.config.ts` if needed
  - `tests/release/p7b-*`
  - `docs/implementation/P7B-OBSERVABILITY-RUNTIME-AUDIT-2026-10-05.md`
  - directly related `AI-HANDOFF.md` / `PROJECT-PROGRESS.md`
- Verification so far:
  - focused P7-B + payment telemetry Vitest: **7 / 7 PASS**
  - focused ESLint: PASS
  - `git diff --check`: PASS
  - raw local `tsc` before `prisma generate` showed stale-generated-Prisma errors and is not accepted as evidence.
  - `pnpm prisma generate` → PASS.
  - generated-client `pnpm exec tsc --noEmit --incremental false` → **PASS**.
  - `pnpm build` with the existing local Test `DATABASE_URL` → **PASS**, including 89/89 static page generation and Next TypeScript.
  - partial build-config probe with only `SENTRY_ORG` set → expected fail-closed error naming the required build trio; exit 1.
  - temporary `.env.local` removed and tracked `src/generated/prisma/**` plus `next-env.d.ts` restored before diff review.
- External activation status:
  - `NEXT_PUBLIC_SENTRY_DSN`: absent in Vercel
  - `SENTRY_AUTH_TOKEN`: absent
  - `SENTRY_ORG`: absent
  - `SENTRY_PROJECT`: absent
  - no external Sentry event/source-map delivery claim is made yet.
- Next exact action: continue P7-B Task 2 only after obtaining a real Sentry project plus `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, and `SENTRY_PROJECT`; then configure Vercel metadata without exposing values, redeploy, verify source-map upload, send a controlled non-sensitive browser/server event, verify environment/release attribution and absence of prohibited PII, and re-check Production runtime health.

### TASK: P7-B-OBS-02 — External Sentry activation gate
- Owner: ChatGPT
- Status: BLOCKED ON EXTERNAL SENTRY PROJECT / CREDENTIALS
- Branch: `ai/phase-7-p7b-sentry-blocker-closeout`
- Base: `main@3a86f74048c140a4d74b8a5b79115dbfb58bba09`
- Goal: activate the already-merged fail-closed Sentry runtime integration and prove source maps + controlled browser/server event delivery without exposing PII or secrets.
- Preflight:
  - [x] Vercel metadata checked: `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT` are absent.
  - [x] Windows Process/User/Machine environment checked: the same four keys are absent.
  - [x] Local project files checked: only `.env.example` placeholders contain Sentry variable names.
  - [x] `sentry-cli` is not installed.
  - [x] Vercel account/project integration configuration lists are empty; no Sentry marketplace integration is already connected.
  - [x] ChatGPT plugin search returned no Sentry connector.
  - [x] No secret value was read, printed, copied, or committed.
- Required external inputs:
  - `NEXT_PUBLIC_SENTRY_DSN`
  - `SENTRY_AUTH_TOKEN`
  - `SENTRY_ORG`
  - `SENTRY_PROJECT`
- Acceptance criteria after credentials exist:
  - [ ] configure intended Vercel env scopes without exposing values
  - [ ] exact-SHA redeploy uploads source maps successfully
  - [ ] controlled non-sensitive browser event visible in Sentry
  - [ ] controlled non-sensitive server event visible in Sentry
  - [ ] environment/release attribution is correct
  - [ ] event payload inspection shows no prohibited PII/secrets
  - [ ] Production runtime error/fatal logs remain healthy
  - [ ] temporary smoke-only mechanism/fixture cleaned
  - [ ] exact-head CI / Vercel / Codex closure evidence complete
- Next exact action: obtain or connect the real Sentry project and the four required values through a secure integration or dashboard path; do not invent credentials and do not weaken the fail-closed runtime while blocked.

### TASK: P7-C-RUNTIME-01 — Production configuration/runtime alignment
- Owner: ChatGPT
- Status: DONE
- Branch: `ai/phase-7-p7c-post-merge-closeout`
- Base: `main@da609c166695ba301a2388e3aafbce1c32d74901`
- Goal: align executable Production runtime/configuration safely, then separate owner/external blockers instead of inventing credentials or purchases.
- Verified work:
  - [x] Vercel Node runtime changed `24.x → 22.x`; `dpl_7EUSUkGwuc7GkDZc4EcGSFVGzVtk` READY; smoke 5/5 HTTP 200; runtime errors none.
  - [x] Production has zero MFA credential rows before the new encryption key.
  - [x] added dedicated Production MFA/pricing keys without exposing values.
  - [x] added explicit booking hold = 15m, cancellation quote = 5m, finance MFA step-up = 15m.
  - [x] exact source `e745bf3` redeployed as `dpl_9fDRqo63LS6eqHGWKnVTkU7g9iTz` = READY; post-env smoke 5/5 HTTP 200; deployment error/fatal logs none.
  - [x] `.env.example` expanded to the launch configuration contract.
  - [x] P7-C + P4-A config + P4-D authorization focused gate = 22/22 PASS after trusted-origin remediation; focused ESLint + `git diff --check` PASS.
  - [x] no custom domain exists on the Vercel team/project.
  - [x] Google Maps launch credentials are absent; provider accommodation editing requires Browser key + Map ID.
  - [x] Supabase Production is healthy PostgreSQL 17.6.1 on Free/tier_free; current docs require Free projects to arrange regular logical exports/off-site backups.
  - [x] historical pre-change Function region was `iad1`, remote from the Seoul Production database; source added `vercel.json` with `regions: ["icn1"]`, and post-merge Production now runs in `icn1`.
  - [x] P7-C Preview Test `DATABASE_URL` override was used on `ai/phase-7-p7c-production-config-runtime` for PR #85 isolation proof; after merge it was moved, without decrypting or resending its value, to the closeout branch `ai/phase-7-p7c-post-merge-closeout`. The pre-move closeout Preview is not accepted for runtime interaction; any new exact-head Preview after this env reassignment inherits the Test override.
  - [x] fresh exact-head `1fafb766bfe3accb4aee7ec2bc074db7ff61feb1` Preview `dpl_DEMhi8bsk3jkquDe8rmkmdyP6iyb` = READY in `icn1`; authenticated `vercel curl` proved Test-only discovery by returning `test-inv-accommodation` / `Test Makkah Stay` and no Production accommodation ID; temporary Test availability marker cleanup = 0; deployment error/fatal logs = none.
  - [x] Preview verification exposed two historical P3-B fixture provider graphs in Production; dependency audit proved zero bookings/financial/provider-member/operational references. Cleanup removed exactly 2 providers / 42 accommodations / 42 units / 126 windows / 105 price plans; all fixture counts are now zero and Production/Preview discovery no longer returns `p3b-preview-*`.
- Remote acceptance:
  - [x] exact-head GitHub CI #578 PASS on `c4abee230bd78a028070618d67ec27707f3885ae`
  - [x] exact-head Vercel Preview READY in `icn1` with verified Supabase Test isolation
  - [x] exact-head Codex review clean after remediation — no major issues
  - [x] PR #85 merged to `main@da609c166695ba301a2388e3aafbce1c32d74901`
  - [x] Production deployment `dpl_3yXhmXGyqmo8ARUYkdruvJ6smrQr` READY in `icn1`; smoke 5/5 HTTP 200; error/fatal logs none
- External blockers carried explicitly:
  - custom branded domain selection/ownership
  - Google Maps Browser key + Map ID + server Routes key
  - recurring durable database backup path (approved paid Supabase backup/PITR or authenticated scheduled off-site logical dump)
- Next exact action: after PR #86 merges, start **P7-E — Mobile Store Release readiness audit** from the new `main`. First action is read-only: inspect current EAS project linkage, Android/iOS release profiles, store metadata/signing/account readiness, and identify external owner/store-account blockers. Do not submit to stores, purchase anything, or bypass P7-B/P7-C/P7-D external blockers.

### TASK: P7-C-EXTERNAL-02 — External launch dependencies
- Owner: Owner / external providers
- Status: BLOCKED
- Branch: none while blocked
- Goal: close the remaining P7-C launch dependencies without inventing credentials or purchases.
- Blockers:
  - branded custom domain must be selected/owned and attached;
  - Google Maps Browser key + Map ID + server Routes key must be supplied with appropriate restrictions;
  - recurring durable database backup path must be owner-approved and restore-tested.
- Resume rule: create a new P7-C branch only after at least one blocker has a real approved input. Do not credit package closure before all three are resolved.

### TASK: P7-E-STORE-01 — Mobile Store Release readiness audit
- Owner: ChatGPT
- Status: DONE / INTERNAL CLOSED / STORE RELEASE BLOCKED
- Branch: `ai/phase-7-p7e-post-merge-closeout`
- Base: `main@1fc03bba9230eeec33a6720571c03ddd1b1fa547`
- Goal: audit and harden mobile store-build readiness without submitting to App Store or Google Play.
- Entry evidence:
  - [x] EAS authenticated as `rehelh`; project `@rehelh-haramain/haramain-journey` linked to `384159cc-5ce7-47f8-a39f-b484c2135ae6`.
  - [x] stable iOS/Android application identifier: `com.rehelh.haramainjourney`.
  - [x] successful Phase 6 Android internal APK build and iOS simulator build verified.
  - [x] EAS production builds = 0.
  - [x] no EAS store submissions returned.
  - [x] EAS production and preview environments contain no variables.
  - [x] production mobile API origin is therefore absent; mobile API config fails closed when missing.
  - [x] App Store Connect status cannot resolve the bundle with any API key available to the project.
  - [x] repository has in-app account creation but no account-deletion flow and no privacy-policy/store metadata surface.
  - [x] Apple/Google account-deletion and privacy-policy requirements re-checked against current official policy pages on 2026-10-05.
- Internal hardening implemented:
  - [x] explicit EAS environment/variant binding for development, preview and production profiles.
  - [x] production-only Android blocklist removes legacy READ/WRITE external-storage permissions.
  - [x] production-only iOS ATS override sets arbitrary loads to false.
  - [x] development/preview config remains unchanged.
  - [x] added `tests/mobile/p7e-store-readiness-contract.test.ts`.
- Verification:
  - P7-E contract: **5 / 5 PASS**
  - Mobile TypeScript: **PASS**
  - Expo Doctor: **21 / 21 PASS**
  - `git diff --check`: **PASS**
  - Production Expo public config: EAS project ID + iOS/Android identifiers unchanged; legacy storage permissions are blocked; iOS ATS arbitrary loads = false.
  - Production Expo introspection: legacy storage permissions carry `tools:node="remove"`; `VIBRATE` is present; `SYSTEM_ALERT_WINDOW` was traced to React Native\'s debug manifest and is **not** claimed as a release/AAB permission. Final AAB permissions remain a production-build verification gate.
  - [x] PR #87 merged to `main@1fc03bba9230eeec33a6720571c03ddd1b1fa547`; exact-head `5b030076b67601861f0453a74b92e6bcc02d2d21` had CI #581 SUCCESS, Vercel Preview READY, and Codex review with no major issues.
  - [x] Post-merge Production deployment `dpl_4Kj1NuSeA1zsaeFtSTtRZSaHuwN2` = READY in `icn1`; recent deployment runtime log query found no `error`/`fatal`, and status-code aggregation recorded HTTP 200 traffic.
- Actual store-release blockers:
  - final Production mobile API origin not configured in EAS;
  - P7-C branded-domain decision remains external;
  - compliant in-app account deletion absent;
  - external web account-deletion path absent;
  - approved/public privacy policy and store disclosures absent;
  - App Store Connect app/API-key/distribution-signing readiness not proven;
  - Google Play Console app/submission-service-account readiness not proven;
  - no production AAB;
  - no production iOS device/App Store build;
  - store listing metadata/screenshots/content-rating/support/privacy fields not verified.
- Safety boundary:
  - no store submission;
  - no paid-plan/developer-program purchase;
  - no Apple/Google credential creation;
  - no Production API env mutation;
  - no account/data deletion semantics invented without an approved retention policy.
- Next exact action: P7-F internal engineering is merged and Production-verified. Keep commercial launch BLOCKED until all authoritative external and policy requirements are closed: Sentry, branded domain/Maps, recurring durable backup, real payment/refund/payout plus Production policy/timing values, mobile store/privacy/account-deletion readiness, approved real-vs-demo provider operating model, customer identity/compliance requirements, actual company/campaign price-plan limits, and Legacy-service ownership cleanup. After those real inputs are resolved, re-run the final launch gate against the integrated Production configuration before any launch claim.

### TASK: P7-F-CLOSEOUT-02 — Post-merge Production verification & documentation closeout
- Owner: ChatGPT
- Status: DONE / CLOSED / MERGED
- Branch: `ai/phase-7-p7f-post-merge-closeout`
- Base: `main@cc0026434d7e60498eb0052dd71569ab1a05ac07`
- Scope: documentation-only closeout after P7-F implementation PR #89; no application-code, schema, credential, purchase, store-submission, or money-movement change.
- Files owned by this closeout:
  - `AI-HANDOFF.md`
  - `PROJECT-PROGRESS.md`
  - `docs/implementation/P7F-FINAL-LAUNCH-GATE-AUDIT-2026-10-05.md`
- Verified implementation/Production evidence:
  - PR #89 merged to `main@cc0026434d7e60498eb0052dd71569ab1a05ac07`.
  - implementation exact head `5b97d22c070a2a675e8ad88cda360eaaac3daeb0`: CI #585 SUCCESS (66/66 completed steps), Vercel Preview READY, Codex no major issues.
  - Production deployment `dpl_88nx6Z9LVENMywZR64aa2obWMbuy` READY in `icn1`.
  - Production migration registry 30/30 healthy; P7-F privilege migration applied.
  - DB boundary: 54/54 RLS, 0 direct `anon`/`authenticated` table DML grants, 0 public `SECURITY DEFINER`; five financial guard functions deny EXECUTE to PUBLIC/anon/authenticated while all five triggers remain installed.
  - Production smoke 5/5 HTTP 200; P7-F security headers present; `X-Powered-By` absent.
  - auditable runtime-health window `2026-10-05T17:59:00Z → 2026-10-05T18:20:00Z`: project runtime errors = none; deployment-scoped Production `error`/`fatal` logs = none; status aggregation = 5 × HTTP 200.
- Closeout verification:
  - initial closeout head `85bd2675e8dde74194b9b0a48cfc4cf3aed0eeaf`: GitHub CI #586 SUCCESS; Vercel Preview `dpl_5ZNzd7KYB28BgQCgNRUqujcjchPh` READY.
  - Codex review on `85bd2675e8` found four documentation issues: blocker list too narrow, Phase 7 row still listed P7-F as remaining, missing closeout handoff record, and missing exact runtime-log query window.
  - this remediation explicitly carries the authoritative PRD/pre-production blockers, marks P7-F internal work complete in the Phase 7 row, adds this handoff record, and records the exact runtime window above.
  - local closeout validation required before push: `git diff --check` and changed-files review limited to the three owned docs.
  - after push, exact-head GitHub CI, Vercel Preview, and Codex re-review must all be green before merge.
- Open risks / authoritative launch decisions:
  - real Sentry activation;
  - branded custom domain and Google Maps credentials;
  - recurring durable Production backup/PITR or equivalent tested off-site backup;
  - real payment/refund/payout integration and approved Production cancellation/refund + financial timing policies;
  - mobile store/privacy/account-deletion/production-artifact readiness;
  - approved real-vs-demo provider operating model;
  - customer identity/compliance requirements;
  - actual company/campaign price-plan limits;
  - all Legacy services linked to approved real providers with no Production reliance on `ownershipGrandfatheredAt`.
- Lock release rule: release `P7-F-CLOSEOUT-02` only after PR #90 merges or closes.
- Closure result: PR #90 merged to `main@cfa3d27978357e46f7d59abb7dbca70a5f890686` after exact-head `6be74c627778df239b6316273dad510ca0b5b5ca` passed CI #587 SUCCESS (66/66), Vercel Preview READY, and Codex review with no major issues. Next action is dependency-driven: keep commercial launch blocked until the authoritative external/policy inputs above are resolved, then re-run the final launch gate against the real integrated Production configuration.

## 4) Locks — ملكية الملفات المؤقتة

- **RELEASED — P6-F / ChatGPT:** PR #78 merged at `63e4ae6`; the implementation lock on `apps/mobile/app.json`, `apps/mobile/eas.json`, `prisma.config.ts`, P6-F tests/docs and related CI files is released.
- **RELEASED — PHASE 6 POST-MERGE CLOSEOUT:** PR #79 merged at `105130e7`; the documentation-only closeout lock is released.
- **RELEASED — P7-A / ChatGPT:** PR #81 merged at `main@e95f917`; the P7-A closure lock is released.
- **RELEASED — P7-B Task 1 / ChatGPT:** PR #82 merged at `main@ab1d2a2`; runtime-hardening implementation lock is released.
- **BLOCKED — P7-B Task 2 / ChatGPT:** branch `ai/phase-7-p7b-sentry-blocker-closeout`; blocker closeout PR #84 is merged at `main@e745bf3`. Real activation remains blocked on an external Sentry organization/project and required configuration.
- **RELEASED — P7-C-RUNTIME-01 / ChatGPT:** PR #85 merged at `main@da609c1`; internal runtime/configuration ownership is released.
- **BLOCKED — P7-C-EXTERNAL-02 / Owner + external providers:** custom domain, Google Maps credentials, and recurring durable backup remain blocked until real approved inputs exist.
- **RELEASED — P7-E-STORE-01 / ChatGPT:** PR #87 merged at `main@1fc03bb`; the implementation lock on EAS/Expo/native-hardening files is released.
- **RELEASED — P7-E-CLOSEOUT-02 / ChatGPT:** PR #88 merged at `main@d6db5e8`; the P7-E closeout-document lock is released.
- **RELEASED — P7-F-LAUNCH-GATE-01 / ChatGPT:** PR #89 merged at `main@cc00264`; repository-side P7-F hardening is merged, Production-verified, and the implementation lock is released.
- **RELEASED — P7-F-CLOSEOUT-02 / ChatGPT:** PR #90 completed the closeout and PR #92 finalized the lock release; P7-F has no remaining internal branch/file ownership.
- **RELEASED — P7-G-INTERNAL-POLICY-01 / ChatGPT:** PR #94 merged to `main@0d275d33d3444b2d23d4016654ee48c44435dded`; Legacy visibility/booking bypass closure is complete.
- **RELEASED — P7-G-ACCOUNT-DELETION-02 / ChatGPT:** PR #95 merged to `main@68804fbbc6b9b0601688b06d1cca4d29b7b2d3cd`; GitHub CI #595 / run `37424596423` completed SUCCESS on exact implementation head `c0420a68bf5cae8d837d48c6a1bc1133a859b067`. The implementation lock is released; no P7-G runtime files remain owned by an active branch.
- **BLOCKED — P7-E-EXTERNAL-02 / Owner + external stores:** final Production API origin/domain, published privacy surfaces, Apple/App Store Connect readiness, Google Play Console readiness, production store artifacts, and listing metadata remain required before public submission.
- P4-A external activation remains deferred to later Phase 7 work and is outside the P7-C/P7-E locks; neither package activates external money movement.
- **BLOCKED — UI-REDESIGN-01 / GitHub Copilot:** visual changes are present in `src/app/globals.css` and `src/app/page.tsx`; color-aware glass service cards and static borders are implemented, but targeted test/lint/build validation remains pending because command execution was denied. Preserve these files and rerun checks only when authorized.
- **BLOCKED — PROVIDER-SELF-SERVICE-01 / GitHub Copilot:** implementation is present; QA is blocked because the user denied the Prisma validation/generation command. Preserve ownership of `prisma/schema.prisma`, `prisma/migrations/20261126120000_add_provider_application_profile/migration.sql`, `src/modules/providers/schemas.ts`, `src/modules/providers/service.ts`, `src/modules/providers/workflow.ts`, `src/modules/providers/fixtures.ts`, `src/app/api/auth/register/route.ts`, `src/app/register/page.tsx`, `src/app/partner/page.tsx`, `src/app/admin/providers/page.tsx`, `src/components/admin/provider-management.tsx`, `src/app/globals.css`, `docs/00-PRD-MVP.md`, `docs/00-ERD.md`, `docs/00-SCOPE-GOVERNANCE.md`, and focused tests until validation is authorized. Git is unavailable in this workspace; preserve all unrelated work.

## 5) التوجيه المركزي المعتمد

### ChatGPT / CTO
- يحدد المهمة والنطاق والمالك.
- يراجع حالة Git والـPR والـCI.
- يمنع تضارب الملكية بين الوكلاء.

### Codex
- يقرأ `AGENTS.md` من نطاق المستودع.
- ينفذ مهمة واحدة على فرع/Worktree مستقل.
- يسلم عبر `AI-HANDOFF.md` وPR مع أدلة الاختبارات.

### OpenCode
- يقرأ `AGENTS.md` من جذر المشروع.
- يستخدم الوكلاء المحليين في `.opencode/agents/` حسب الحاجة:
  - `implementer` — تنفيذ مهمة محددة.
  - `reviewer` — مراجعة diff بدون تعديل.
  - `qa` — التحقق من الاختبارات والبوابات.
  - `security` — مراجعة الأمن والعزل وFail-Closed.
- يسلم عبر نفس `AI-HANDOFF.md` وPR.

## 6) قواعد التسليم السريع

عند توقف أي وكيل بسبب حد استخدام أو انتهاء الجلسة:

1. الوكيل البديل يقرأ `AGENTS.md` ثم `AI-HANDOFF.md`.
2. يفحص branch/status/diff/commits.
3. يتحقق من آخر اختبار مثبت.
4. لا يلمس ملفًا LOCKED لوكيل آخر.
5. يكمل من آخر حالة مثبتة بدل إعادة العمل من الصفر.
6. يحدث هذا الملف وPR قبل إنهاء الجلسة.

## 7) بوابات الجودة المشتركة

حسب نطاق المهمة، يثبت الوكيل ما ينطبق من:

- `pnpm lint`
- `pnpm test`
- targeted Vitest
- `pnpm build`
- PostgreSQL migration verification
- relevant E2E / Release Gate
- Preview smoke test

لا تعتبر نتيجة غير منفذة PASS.

## 8) نموذج تسليم لكل مهمة

```md
### TASK: <id> — <title>
- Owner: <agent>
- Status: READY | CLAIMED | IN_PROGRESS | BLOCKED | REVIEW | QA | DONE
- Branch: <branch>
- Goal: <one sentence>
- Acceptance criteria:
  - [ ] ...
- Files touched:
  - `...`
- Tests run:
  - `<command>` → PASS/FAIL
- Last known good commit: `<sha>`
- Risks/blockers: <none or details>
- Next exact action: <single concrete action>
```

## 9) مبدأ التشغيل

Git + `AGENTS.md` + `AI-HANDOFF.md` + الاختبارات + `PROJECT-PROGRESS.md` هي الذاكرة المشتركة للفريق. لا يعتمد أي وكيل على المحادثة السابقة وحدها، ولا يعمل وكيلان على نفس الملف في الوقت نفسه.
## Latest outgoing handoff — 2026-09-20 Codex

- Branch: `ai/phase-2-provider-portals`; base Task 2 commit: `6b03f4e` (`feat: define provider campaign service contract`).
- Active task: Task 2 review-fix round 1 only; Tasks 3–8 are not started.
- Task 1 remains committed at `163286a`.
- Task 2 baseline evidence at `6b03f4e`: `pnpm.cmd vitest run tests/provider-portal/campaign-schema.test.ts tests/admin/service-workflow.test.ts` passed (2 files, 13 tests), and `pnpm.cmd lint` passed under Node 22/pnpm 11.19.0.
- Fix-round scope: explicit rejection coverage for equal dates, positive-but-wrong inclusive UTC duration, malformed dates, empty required draft text, and all server-owned input fields including `statusVersion`, `createdAt`, and `updatedAt`.
- Outstanding concerns: full `pnpm.cmd test` remains blocked by invalid/missing `DATABASE_URL` in three existing PostgreSQL suites, and `pnpm.cmd build` has the pre-existing stale `.next/dev` removed-route type-check failure; focused-test and lint evidence is recorded below.
- Working tree contains unrelated generated/tooling artifacts (`next-env.d.ts`, `.pnpm-store/`, `.vercel/`, and `tsconfig.tsbuildinfo`); preserve them.
- No push, merge, main, or PR #44 action occurred.

### Task 2 — Provider Portal campaign contract, review-fix round 1
- Owner: Codex
- Status: DONE
- Branch: `ai/phase-2-provider-portals`
- Base implementation: `6b03f4e` (`feat: define provider campaign service contract`).
- Changed: campaign draft timestamps now require ISO datetime strings before coercion; cross-field duration validation waits for parsed dates. Explicit tests cover equal-date rejection, positive-but-wrong inclusive UTC duration, malformed dates, empty required text, and server-owned `providerOrganizationId`, `status`, `statusVersion`, `createdAt`, and `updatedAt` rejection.
- Files touched: `src/modules/provider-portal/campaign-schemas.ts`, `tests/provider-portal/campaign-schema.test.ts`, `docs/superpowers/plans/2026-09-20-hajj-umrah-campaign-domain.md`, `AI-HANDOFF.md`.
- Test evidence: Node 22.23.2 red run of `pnpm vitest run tests/provider-portal/campaign-schema.test.ts` failed as expected (1 malformed-date test; `null` coerced to Unix epoch). Node 22.23.2 `pnpm vitest run tests/provider-portal/campaign-schema.test.ts tests/admin/service-workflow.test.ts` → PASS (2 files, 26 tests); Node 22.23.2 `pnpm lint` → PASS.
- Outstanding concerns: full `pnpm test` remains blocked by invalid/missing `DATABASE_URL` in three existing PostgreSQL suites. `pnpm build` was not rerun for this narrowly scoped fix and has the pre-existing stale `.next/dev` removed-route type-check failure.
- Locks: released after this commit; unrelated generated/tooling artifacts remain preserved.
- Next exact action: do not start Task 3 in this handoff; it requires a separately assigned owner.

## Latest outgoing handoff — 2026-09-21 Codex

- Branch: `ai/phase-2-provider-portals`; Task 3 base was `38fdb9c` and Task 3 is committed at `1bd9d30` (`feat: add provider campaign draft lifecycle`).
- Active task: Task 3 only — DONE. Tasks 4–8 remain not started.
- Ownership/locks: Task 3 ownership was explicitly assigned to Codex; no active locks remain.
- Unrelated generated/tooling artifacts (`next-env.d.ts`, `.pnpm-store/`, `.vercel/`, and `tsconfig.tsbuildinfo`) remain preserved and unstaged.
- No push, merge, main, or PR #44 action occurred.

### Task 3 — Tenant-scoped Campaign reads and draft lifecycle
- Owner: Codex
- Status: DONE
- Branch: `ai/phase-2-provider-portals`
- Base implementation: `38fdb9c` (`fix: harden provider campaign draft validation`).
- Changed: added scoped Campaign list/detail reads; Campaign DRAFT create/update/submit lifecycle with strict validated payloads, strong ETags, full CAS snapshots, ordered contiguous program-day submission validation, and `SERVICE_STATUS_CHANGED` audit. Provider service lists now include Campaign rows only for `all`/`campaign`, use `departureCity ← destination`, and show neutral `—` availability. The existing create entrypoint delegates only explicit `campaign` provider kinds, without transport fallthrough.
- Files committed: `src/modules/provider-portal/campaign-data.ts`, `src/modules/provider-portal/campaign-mutations.ts`, `src/modules/provider-portal/data.ts`, `src/modules/provider-portal/mutations.ts`, `tests/provider-portal/campaign-mutations.test.ts`, `tests/provider-portal/campaign-security.test.ts`, `tests/provider-portal/draft-mutations.test.ts`, `tests/provider-portal/query-isolation.test.ts`, `docs/superpowers/plans/2026-09-20-hajj-umrah-campaign-domain.md`.
- Test evidence: Node 22.23.2 RED run of `pnpm vitest run tests/provider-portal/campaign-mutations.test.ts tests/provider-portal/campaign-security.test.ts` failed as expected because both new modules were absent. Node 22.23.2 final `pnpm vitest run tests/provider-portal/campaign-mutations.test.ts tests/provider-portal/campaign-security.test.ts tests/provider-portal/draft-mutations.test.ts tests/provider-portal/query-isolation.test.ts` → PASS (4 files, 52 tests). `pnpm lint` → PASS. `pnpm test` → 42 files / 263 tests passed; three existing PostgreSQL suites failed at import because `DATABASE_URL` is invalid or absent.
- Type-check evidence: `pnpm exec tsc --noEmit` reported no Task 3 diagnostics, but remains blocked by eight pre-existing stale `.next/dev/types/validator.ts` references to removed routes.
- Last known good commit: `1bd9d30`.
- Risks/blockers: a valid isolated PostgreSQL `DATABASE_URL` is needed to run the three blocked existing integration suites; stale `.next/dev` route validator artifacts still block a fully clean TypeScript/build gate.
- Next exact action: Task 4 owner may start only the Program Day lifecycle in a new handoff; do not alter the Task 3 Campaign lifecycle without new tests.

## Latest outgoing handoff — 2026-09-21 Codex

- Branch: `ai/phase-2-provider-portals`; Task 3 review-fix round only. Tasks 4–8 remain not started.
- Owner/lock: Codex; no active lock remains after the scoped fix commit.
- Unrelated generated/tooling artifacts (`next-env.d.ts`, `.pnpm-store/`, `.vercel/`, and `tsconfig.tsbuildinfo`) remain preserved and unstaged.
- No push, merge, main, or PR #44 action occurred.

### Task 3 — Campaign lifecycle review-fix round
- Owner: Codex
- Status: REVIEW
- Branch: `ai/phase-2-provider-portals`
- Base: `1bd9d30` (`feat: add provider campaign draft lifecycle`).
- Changed: Campaign create/update audits use `PROVIDER_CAMPAIGN_DRAFT_CREATED` / `PROVIDER_CAMPAIGN_DRAFT_UPDATED`; all Campaign lifecycle audit metadata now contains `campaignType`; Campaign reads/listing require the owning `HAJJ_UMRAH` organization in addition to tenant scope; same-instant dates are a no-op and leave write/audit/ETag untouched. Direct tests cover a gapped `[1,3]` program and the three audit contracts.
- Files touched: `src/modules/provider-portal/campaign-data.ts`, `src/modules/provider-portal/campaign-mutations.ts`, `tests/provider-portal/campaign-mutations.test.ts`, `tests/provider-portal/campaign-security.test.ts`, `docs/superpowers/plans/2026-09-20-hajj-umrah-campaign-domain.md`, `AI-HANDOFF.md`.
- Test evidence: Node 22.23.2 / pnpm 11.19.0 RED run of the two Campaign files failed in seven expected assertions. The direct `[1,3]` regression failed after a temporary removal of the gap predicate and passed after restoration. Task 3 focused suite (`campaign-mutations`, `campaign-security`, `draft-mutations`, `query-isolation`) → PASS (4 files, 54 tests); `tests/admin/service-workflow.test.ts` → PASS (3 tests); `pnpm lint` → PASS. `pnpm test` → 42 files / 265 tests passed; three existing PostgreSQL suites failed at import because `DATABASE_URL` is invalid or absent.
- Relevant check: `pnpm exec tsc --noEmit` has no Task 3 diagnostics; it remains blocked by eight pre-existing stale `.next/dev/types/validator.ts` references to removed routes.
- Risks/blockers: an isolated valid PostgreSQL `DATABASE_URL` is required for the three database suites; stale `.next/dev` artifacts still prevent a clean TypeScript/build gate.
- Next exact action: reviewer may inspect only the Task 3 review-fix diff; do not start Task 4 from this handoff.

## Active implementation handoff - 2026-09-21 Codex

### Task 4 - Implement Program Day lifecycle with campaign-level concurrency
- Owner: Codex
- Status: DONE
- Branch: `ai/phase-2-provider-portals`
- Base: `801deca` (`fix(provider-portal): harden campaign lifecycle contracts`).
- Changed: added tenant-scoped create/update/delete lifecycle for Campaign Program Days. Each mutation requires a `HAJJ_UMRAH` DRAFT Campaign and matching strong Campaign ETag; it scopes the day by `campaignId`/`dayId`, proactively detects same-Campaign duplicate day numbers, translates Prisma `P2002` to `CAMPAIGN_PROGRAM_DAY_CONFLICT`, CAS-touches the Campaign token, re-reads it for the refreshed ETag, and writes a matching AuditLog event.
- Files touched: `src/modules/provider-portal/campaign-program.ts`, `tests/provider-portal/campaign-program.test.ts`, `docs/superpowers/plans/2026-09-20-hajj-umrah-campaign-domain.md`, `AI-HANDOFF.md`.
- Test evidence: Node 22.23.2 / pnpm 11.19.0 RED run of `pnpm vitest run tests/provider-portal/campaign-program.test.ts` failed as expected because the module was absent. Final `pnpm vitest run tests/provider-portal/campaign-program.test.ts tests/provider-portal/campaign-mutations.test.ts` -> PASS (2 files, 23 tests). `pnpm lint` -> PASS.
- Relevant check: `pnpm exec tsc --noEmit` is blocked by the eight pre-existing stale `.next/dev/types/validator.ts` references to removed routes; its output has no Task 4 diagnostic.
- Last known good commit: `ba80abc` (`feat: add campaign program day lifecycle`).
- Risks/blockers: a clean repository type-check still requires regenerating or removing the stale `.next/dev` artifacts outside this task. The pre-existing PostgreSQL suites still require an isolated valid `DATABASE_URL`; they were not rerun for this focused Task 4 change.
- Locks: released after commit. Unrelated generated/tooling artifacts remain preserved and unstaged.
- Next exact action: await an explicit Task 5 assignment; Task 5 code remains untouched.

## Active implementation handoff - 2026-09-21 Codex

### Task 5 - Expose Campaign API routes with existing security/error semantics
- Owner: Codex
- Status: DONE
- Branch: `ai/phase-2-provider-portals`
- Base: `ba80abc` (`feat: add campaign program day lifecycle`).
- Goal: expose the existing provider Campaign and Program Day lifecycles through the Provider Portal routes without changing ownership, authorization, ETag, or error semantics.
- Changed: the Provider Portal root POST dispatches `HAJJ_UMRAH` through `createProviderCampaignDraft`; dynamic Campaign GET/PATCH/submit paths use `isProviderServiceKind` and explicit Campaign delegates; Program Day POST/PATCH/DELETE routes use `protectProviderMutation`, forward `If-Match`, and return the refreshed Campaign ETag; `CAMPAIGN_PROGRAM_DAY_CONFLICT` maps generically to HTTP 409.
- Files committed: `src/app/api/provider/services/route.ts`, `src/app/api/provider/services/[kind]/[serviceId]/route.ts`, `src/app/api/provider/services/[kind]/[serviceId]/submit/route.ts`, `src/app/api/provider/services/campaign/[serviceId]/program-days/route.ts`, `src/app/api/provider/services/campaign/[serviceId]/program-days/[dayId]/route.ts`, `src/modules/provider-portal/api.ts`, `tests/provider-portal/api-security.test.ts`, and `tests/provider-portal/mutation-security.test.ts`.
- Test evidence: Node 22.23.2 / pnpm 11.19.0 RED run of `pnpm vitest run tests/provider-portal/api-security.test.ts tests/provider-portal/mutation-security.test.ts` failed as expected because the Program Day route module was absent (the mutation-security file still passed 7 tests). The same command after implementation passed (2 files, 23 tests). Required final `pnpm vitest run tests/provider-portal/api-security.test.ts tests/provider-portal/mutation-security.test.ts tests/provider-portal/campaign-security.test.ts` passed (3 files, 28 tests); `pnpm lint` passed.
- Relevant checks: `pnpm test` passed 43 files / 283 tests but failed three pre-existing PostgreSQL suites (`pricing-postgres-integration`, `financial-lifecycle-postgres`, and `financial-policy`) because `DATABASE_URL` is invalid in this environment. `pnpm exec tsc --noEmit` reported only the eight pre-existing missing-route references in `.next/dev/types/validator.ts`, with no Task 5 diagnostic.
- Last known good commit: `deaf3b2256c34bdd0823832713bbde0ad7a433a9` (`feat: expose provider campaign APIs`).
- Risks/blockers: a valid isolated PostgreSQL `DATABASE_URL` and cleanup/regeneration of stale `.next/dev` artifacts are still required for fully clean repository-wide gates. Existing unstaged Task 4 handoff/ledger and generated/tooling artifacts remain preserved. Task 6 was not started or changed.
- Locks: released after commit.
- Next exact action: await a separately assigned Task 6 owner; do not start Task 6 from this handoff.

## Active implementation handoff - 2026-09-21 Codex

### Task 6 - Add Arabic Provider Portal UI for Campaign create/edit/detail/program
- Owner: Codex
- Status: DONE
- Branch: `ai/phase-2-provider-portals`
- Base: `deaf3b2` (`feat: expose provider campaign APIs`).
- Goal: provide the approved Campaign-only Arabic Provider Portal form, listing, detail/edit, and Program Day editor while preserving existing Campaign API/auth/ETag/error behavior and accommodation/transport UI.
- Changed: added `CampaignServiceForm` with the approved Arabic Campaign fields, explicit UTC ISO date JSON values, CSRF, and PATCH ETag handling; added a DRAFT-only Program Day editor that applies every successful response ETag before its next POST/PATCH/DELETE/submit mutation; introduced Campaign branches in create/list/detail/edit while retaining the accommodation/transport form and links; Campaign details show policies and ordered days but never pricing or inventory/availability controls. `data.ts` now forwards the selected Campaign type so list rows truthfully label `حج` or `عمرة` and preserve `—` availability.
- Files committed: `src/components/provider/campaign-service-form.tsx`, `src/components/provider/campaign-program-editor.tsx`, `src/app/provider/services/page.tsx`, `src/app/provider/services/new/page.tsx`, `src/app/provider/services/[kind]/[id]/page.tsx`, `src/app/provider/services/[kind]/[id]/edit/page.tsx`, `src/modules/provider-portal/data.ts`, `tests/provider-portal/campaign-ui-acceptance.test.ts`.
- Test evidence: Node 22.23.2 / pnpm 11.19.0 RED run of `pnpm vitest run tests/provider-portal/campaign-ui-acceptance.test.ts` failed as expected because `campaign-service-form.tsx` was absent. Two subsequent targeted RED→GREEN checks covered the Program Day PATCH/DELETE query position and nullable `excludedServices`; the final focused UI test passed (1 file, 4 tests). Required final UI command `pnpm vitest run tests/provider-portal/campaign-ui-acceptance.test.ts tests/provider-portal/inventory-ui-acceptance.test.ts tests/provider-portal/pricing-ui-acceptance.test.ts` → PASS (3 files, 10 tests). Task 1–5 focused regressions → PASS (9 files, 113 tests). `pnpm lint` → PASS.
- Relevant gates: `pnpm test` → 44 files / 287 tests passed; only the three pre-existing PostgreSQL suites failed while parsing invalid `DATABASE_URL`. `pnpm exec tsc --noEmit` showed no Task 6 diagnostic and only the eight pre-existing stale `.next/dev/types/validator.ts` missing-route references. `pnpm build` regenerated Prisma and reached Next type-checking, but the harness supplied no terminal build result; `.next/diagnostics` reports the type-checking stage and direct type-check confirms the known stale blockers.
- Last known good commit: `c35e5cd` (`feat: add campaign provider portal UI`).
- Rulings: the approved per-Campaign Hajj/Umrah list label requires one narrow data mapper addition outside the originally enumerated UI files; DRAFT Campaign submission is exposed through the Program editor to complete the approved provider lifecycle and uses the same rotating ETag state.
- Locks: released. Existing unstaged Task 4/5 handoff/ledger and generated/tooling artifacts remain preserved.
- Next exact action: await a separately assigned Task 7 owner; Task 7 code remains untouched.

## Active implementation handoff - 2026-09-21 Codex

### Task 7 - Add PostgreSQL 17 Campaign Release Gate and full regression coverage
- Owner: Codex
- Status: QA
- Branch: `ai/phase-2-provider-portals`
- Base: `c35e5cd` (`feat: add campaign provider portal UI`).
- Goal: add the PostgreSQL 17 Campaign lifecycle/security release gate and run it in CI alongside existing Provider Portal and security gates, without beginning Task 8.
- Changed: committed `scripts/e2e-provider-campaign-gate.mjs` creates run-keyed synthetic data for two `HAJJ_UMRAH` owner tenants plus accommodation/transport regression providers. It validates MFA owner login; UMRAH Campaign creation (`201`, `DRAFT`, strong ETag); cross-tenant `404`; PATCH `428`/stale `412`/current success and new ETag; Program Day 1/new ETag, stale-tag `412`, Program Day 2, duplicate-day `409`; submit to `UNDER_REVIEW`; post-submit edit `412`; accommodation create/update and transport create smoke. It throws on any failed assertion and prints `PROVIDER_CAMPAIGN_GATE: PASS` only on success. `.github/workflows/ci.yml` launches the existing built app with the CI job environment immediately after the Provider Portal Phase 2A E2E step, runs the new gate against the same PostgreSQL 17 service, and exposes its log on failure.
- Files committed: `scripts/e2e-provider-campaign-gate.mjs`, `.github/workflows/ci.yml`.
- Tests/evidence: Node `v22.23.2` / pnpm `11.19.0`; RED `node scripts/e2e-provider-campaign-gate.mjs` -> expected `MODULE_NOT_FOUND` before creation; `node --check scripts/e2e-provider-campaign-gate.mjs` + `git diff --check` -> PASS; focused `pnpm vitest run tests/provider-portal/authorization.test.ts tests/provider-portal/campaign-schema.test.ts tests/provider-portal/campaign-mutations.test.ts tests/provider-portal/campaign-security.test.ts tests/provider-portal/campaign-program.test.ts tests/provider-portal/api-security.test.ts tests/provider-portal/mutation-security.test.ts tests/provider-portal/query-isolation.test.ts tests/provider-portal/draft-mutations.test.ts tests/provider-portal/campaign-ui-acceptance.test.ts tests/admin/service-workflow.test.ts` -> PASS (11 files, 127 tests); `pnpm lint` -> PASS. `pnpm test` -> 44 files / 287 tests passed, with only known `pricing-postgres-integration`, `financial-lifecycle-postgres`, and `financial-policy` import failures caused by invalid/missing `DATABASE_URL`. Local `node scripts/e2e-provider-campaign-gate.mjs` -> BLOCKED before assertions because `DATABASE_URL` is absent; marker not emitted. `pnpm build` compiled and then failed only on the eight pre-existing stale `.next/dev/types/validator.ts` missing-route references. `pnpm test:e2e:browser` -> BLOCKED because the stale-route build failure leaves no production build for `next start`.
- Self-review: PASS; no Task 7 defect found. The harness exposes no reviewer-subagent tool, so this is author self-review rather than an independent review.
- Last known commit: `9fa9e63d1fb20a422f5f17c4fbf419072cb3d4e5` (`test: gate provider campaign lifecycle`).
- Risks/blockers: valid isolated PostgreSQL 17 `DATABASE_URL` plus the normal CI app environment are still required for a local full gate execution and `PROVIDER_CAMPAIGN_GATE: PASS`. The three database suite failures and eight stale `.next/dev` route references pre-date Task 7 and remain outside its scope.
- Locks: released after commit; preserve the pre-existing unstaged Task 4-6 handoff/ledger and generated/tooling artifacts.
- Next exact action: run the new gate in CI or an isolated PostgreSQL 17 environment, then report its marker; do not start Task 8.

## Active implementation handoff - 2026-09-21 Codex

### Task 8 - P2-A release-evidence closure and project-truth update
- Owner: Codex
- Status: BLOCKED — local closure evidence is recorded, but P2-A is not DONE and cannot receive its 8% credit.
- Branch: `ai/phase-2-provider-portals`
- Base: `9fa9e63d1fb20a422f5f17c4fbf419072cb3d4e5` (`test: gate provider campaign lifecycle`).
- Scope: document the truthful P2-A release-evidence state only; no feature work, push, merge, change to `main`, or PR state action was performed.
- Fresh local evidence (Node `v22.23.2`, pnpm `11.19.0`): the Tasks 1–7 focused regression command passed (`11` files, `127` tests); `pnpm.cmd lint` passed; `node --check scripts/e2e-provider-campaign-gate.mjs` passed. `pnpm.cmd exec tsc --noEmit` failed only on eight known stale `.next/dev/types/validator.ts` references to removed routes. `pnpm.cmd build` compiled successfully, then failed at the same eight TypeScript references. `DATABASE_URL` is absent; `node scripts/e2e-provider-campaign-gate.mjs` therefore stopped before assertions with `Error: DATABASE_URL is required`, and did not emit `PROVIDER_CAMPAIGN_GATE: PASS`.
- Inherited Task 1–7 evidence: Task 7 previously recorded the three known PostgreSQL suite import failures — `pricing-postgres-integration`, `financial-lifecycle-postgres`, and `financial-policy` — when `DATABASE_URL` is invalid or absent. Those suites were not rerun in Task 8 because this environment still has no valid isolated PostgreSQL URL.
- P2-A status: implementation and focused local regressions are evidenced, but release evidence remains incomplete. Keep Phase 2 at `72%`; do not mark P2-A DONE and do not credit it to `80%`. P2-B remains the next intended package only after the checklist below is complete; it is not active.
- Remaining release-evidence checklist: (1) push an authorized commit and wait for GitHub Actions CI, including the PostgreSQL 17 campaign gate with `PROVIDER_CAMPAIGN_GATE: PASS`; (2) run the PostgreSQL suites/gate with a valid isolated PostgreSQL 17 `DATABASE_URL`; (3) confirm Vercel Preview is Ready for that pushed commit; (4) perform and record manual Preview campaign smoke; (5) perform and record accommodation and transport Preview regression smoke.
- Self-review: the three Task 8 truth records were checked for unsupported completion claims; none claim GitHub CI, PostgreSQL gate, Vercel Preview, or manual Preview smoke passed.
- Files changed: `AI-HANDOFF.md`, `PROJECT-PROGRESS.md`, `docs/implementation/PHASE2-PROVIDER-AUDIT-2026-09-20.md`.
- Locks: no production/code lock taken; pre-existing unstaged handoff/plan and generated/tooling artifacts remain preserved.
- Next exact action: a separately authorized release-evidence owner must complete the remaining checklist before activating P2-B or changing P2-A/Phase 2 status.

## Latest outgoing handoff — 2026-09-21 OpenCode (independent Task 8 review + final whole-branch review)

### Task 8 — Independent REVIEW (OpenCode reviewer subagent)
- Status: REVIEW → **PASS** (accepted as truthful Task 8 closure state; no must-fix).
- Base: `00cd128` (`docs: record P2-A release evidence blockers`). Prior Codex reviewer result was unavailable, so the full independent review was performed per the takeover instruction.
- Verdict: the three truth records (`AI-HANDOFF.md`, `PROJECT-PROGRESS.md`, `docs/implementation/PHASE2-PROVIDER-AUDIT-2026-09-20.md`) are truthful and internally consistent. They do NOT claim GitHub CI, `PROVIDER_CAMPAIGN_GATE: PASS`, Vercel Preview, or manual Preview smoke passed. Phase 2 stays at **72%**, P2-A is **not DONE**, no 8% credit to 80%, no push/merge/`main` action. Fail-Closed behavior confirmed correct.
- Confirmed repo facts: HEAD=`00cd128`; branch ahead of origin by 10 commits (not pushed); `.env` exists but `DATABASE_URL` is not loaded into node/vitest processes — the gate exits before assertions with `DATABASE_URL is required`; gate script and CI step exist and are committed (`scripts/e2e-provider-campaign-gate.mjs`, `.github/workflows/ci.yml`); the eight stale `.next/dev/types/validator.ts` removed-route refs pre-date the branch.
- Should-fix (non-blocking, recorded for release-evidence owner): (1) wording precision — "DATABASE_URL is absent" should say "not available in the gate/test process environment; local `.env` value unvalidated"; (2) committed ledger is discontinuous for Tasks 4–7 (their handoff/plan entries exist only in the working tree) — commit or attach them at closeout.
- Nits: spec §19.1 isolated migration verification is implied via CI but not an explicit checklist bullet; §19.7 Admin Services regression not named in checklist item 5.

### Final whole-branch review — 668cec9..HEAD (OpenCode reviewer subagent)
- Verdict: **APPROVE-WITH-NOTES** for the implementation code (Tasks 1–7) against the approved design spec.
- PASS areas: additive-only migration `20260920090000_add_campaign_domain` with DB CHECKs + RLS/REVOKE hardening; `ProviderServiceKind` isolated from global `ServiceKind` (unchanged); strict `.strict()` schemas rejecting server-owned fields; tenant-scoped reads/mutations from `ProviderContext`; DRAFT-only lifecycle with CAS `updateMany` and `statusVersion` increment on submit; program-day mutations CAS-touch the Campaign token and rotate its ETag; duplicate day `CAMPAIGN_PROGRAM_DAY_CONFLICT`→409; API routes preserve 428/412/404 semantics and accommodation/transport handlers; Arabic campaign UI with rotating ETag and no pricing/inventory/availability links for campaign; run-keyed PG17 gate `PROVIDER_CAMPAIGN_GATE: PASS` only on full success; CI preserves all pre-existing gates; no hardcoded secrets; no global ServiceKind expansion; no pricing/capacity/inventory/Booking relation introduced.
- Nits (non-blocking): two generated prisma model files (`Campaign.ts`, `CampaignProgramDay.ts`) are gitignored/untracked so a raw checkout needs `prisma generate` (CI already runs it); `listProviderCampaigns` in `campaign-data.ts` is exported/tested but unused by routes (dead code — wire up or remove); `excludedServices` cannot be reset to `NULL` once set (empty string vs null shape).
- Must-fix release blockers before any push/CI: the pre-existing Phase 2A smoke (`scripts/e2e-provider-portal-smoke.mjs:56-57`) asserts HAJJ_UMRAH API `404` + UI "غير متاحة في Phase 2A" — P2-A reverses both, so "E2E Provider Portal Phase 2A flow" (ci.yml:100) will FAIL before the campaign gate (ci.yml:116) runs. CI cannot go green until this smoke is updated to the new supported state. This is the primary unresolved blocker to release-evidence checklist item (1).

### Security review (OpenCode security subagent) — same range
- Verdict: **APPROVE-WITH-NOTES** (no confirmed production vulnerability).
- Confirmed preserved: tenant isolation/IDOR non-reveal (404 pattern), strict schema (no mass assignment), MFA/CSRF/Trusted Origin on all mutations, MANAGE_SERVICES gates, PostgreSQL-only hardening (RLS + GRANT revoke) matching the Phase 1 hardening pattern, no secrets in the diff, audit logs without sensitive data.
- F1 (must-fix, same as above): `e2e-provider-portal-smoke.mjs:56-57` asserts the inverse of P2-A and fails CI before the campaign gate. Security-review fix candidacy: replace with the new supported behavior (campaign creation 201 + UI form present) or move HAJJ_UMRAH assertions into the campaign gate.
- F2 (should-fix): draft PATCH CAS relies on Prisma `@updatedAt` auto-set for CAS/ETag rotation rather than a `statusVersion {increment}`; the pattern matches the existing provider service draft pattern, and the gate asserts ETag rotation (gate :247) — recommend `statusVersion: {increment: 1}` in a follow-up hardening pass, no current vulnerability.
- Nits: gate leaves run-keyed synthetic rows on failed runs (ephemeral per-job PG — acceptable); HAJJ_UMRAH UI truthfulness considerations only in the stale 2A smoke.

### Open decisions for the release-evidence owner
1. Must fix `e2e-provider-portal-smoke.mjs:56-57` (F1) so CI can reach the campaign gate; then authorized push + CI + `PROVIDER_CAMPAIGN_GATE: PASS`.
2. Decide `listProviderCampaigns` dead-code disposition and `excludedServices` nullability (nits).
3. Apply should-fix wording to Task 8 records and commit/attach Tasks 4–7 ledger entries at closeout.
4. P2-A remains **not DONE**; Phase 2 remains **72%**; no credit to 80% until checklist items 1–5 are fully evidenced.
- Locks: none taken; all pre-existing unstaged handoff/plan and generated/tooling artifacts preserved unmodified.
- Next exact action: resolve F1 (the CI-blocking smoke stale-assertion) as a new implementation task on this branch before any authorized push.

## F1 follow-up — 2026-09-21 Codex

- Scope: fixed only the stale HAJJ_UMRAH assertions in `scripts/e2e-provider-portal-smoke.mjs`.
- Change: the smoke now verifies the supported provider campaign creation page returns `200` and contains `إنشاء مسودة` and `نوع الحملة`; accommodation and transport coverage is unchanged, and no campaign lifecycle is duplicated.
- Status: implementation complete; P2-A remains **not DONE** and Phase 2 remains **72%**.
- Verification: `node --check scripts/e2e-provider-portal-smoke.mjs` passed; the live smoke was blocked before assertions because `DATABASE_URL` is unavailable; focused Provider Portal Vitest regression passed (4 files, 32 tests); `pnpm.cmd lint` and `git diff --check` passed.
- Commit/review: local F1 commit `b9cb0fa` (amended after review); independent focused review verdict **APPROVE-WITH-MINOR-FINDING**, with the only minor handoff-staleness finding corrected in this commit. No Critical or Important findings.
- Remaining release blockers: authorized push, GitHub CI including the PostgreSQL campaign gate PASS marker, Vercel Preview Ready, manual Preview campaign smoke, and accommodation/transport Preview regression smoke. No local PostgreSQL PASS is claimed without `DATABASE_URL`.

## P2-A release closure — 2026-09-21

- **Status:** P2-A **DONE**; Phase 2 is **80%** with **20%** remaining. P2-B is not active and has not started.
- **Release head:** `12733e80c5bd9a7520581925d49ab4028a7f73fa` on `ai/phase-2-provider-portals`.
- **GitHub CI:** PASS for the pushed head, including `PROVIDER_CAMPAIGN_GATE: PASS`.
- **Vercel Preview:** successful for the same head.
- **HAJJ_UMRAH manual Preview smoke:** PASS. The provider portal opened; `/provider/services` loaded after the campaign migration; the creation form opened; a real UMRAH DRAFT was created; its detail page opened; it appeared in the provider services list; no “not available in Phase 2A” message remained; and all temporary smoke data was cleaned up.
- **Accommodation/transport regression smoke:** previously manually verified and preserved as evidence; not repeated during this closure.
- **Local limitations remain historical only:** local `DATABASE_URL` was unavailable for the earlier gate attempt and local stale `.next/dev` type artifacts remained, but remote CI supplied the required campaign-gate evidence. No local PostgreSQL PASS is being claimed.
- **Next exact action:** continue only with a separately authorized Phase 2 package after PR #44 review; do not start P2-B from this handoff.

## P2-B Task 1 — Campaign commerce schema/migration — 2026-09-21

- **Owner:** Codex (single Task 1 implementer)
- **Status:** DONE locally; Task 2 and all later tasks remain blocked/not started.
- **Base:** `0a287713eb1f3f71c2203026808fda50562a89d7`
- **Branch:** `ai/phase-2-p2b-campaign-commerce`
- **Changed files:** `prisma/schema.prisma`; `prisma/migrations/20260921090000_add_campaign_commerce_domain/migration.sql`; `tests/security/campaign-commerce-postgres-only-migration.test.ts`; this handoff entry.
- **Implementation:** added optional one-to-one `Campaign.price`/`Campaign.capacity` relations with `CampaignPrice` and `CampaignCapacity`; integer positive price amount; uppercase three-letter currency default `SAR`; positive total capacity; bounded reserved capacity defaulting to zero; independent version/timestamps; additive PostgreSQL tables, unique ownership indexes, Campaign foreign keys, checks, RLS, and conditional `anon`/`authenticated` revokes. No accommodation/transport models or production service/API/UI code changed.
- **Evidence:** RED focused run was attempted before implementation; initial sandbox run was blocked by pnpm EPERM, then the escalated pnpm run completed dependency setup. GREEN `pnpm exec vitest run tests/security/campaign-commerce-postgres-only-migration.test.ts` → PASS (1 file, 4 tests). `pnpm exec prisma validate` → PASS. `pnpm exec prisma generate` → PASS; generated output was restored and is not part of this task. `pnpm lint` → PASS. `pnpm exec tsc --noEmit` → PASS. `git diff --check` passed after generated artifacts were restored.
- **Locks:** Task 1 files owned through this local commit; no Task 2 files or shared production service/API/UI files touched.
- **Next exact action:** independent review of this Task 1 commit; only after review may a separately authorized implementer begin Task 2.

## P2-B Task 2 — Strict commerce schemas and independent ETags — 2026-09-21

- **Owner:** Codex
- **Status:** QA locally; P2-B is not DONE, Phase 2 remains 80%, and P2-C has not started.
- **Base:** `1f8fed0ec2262b3e199ecce080720c3c4a95df74` on `ai/phase-2-p2b-campaign-commerce`.
- **Changed files:** `src/modules/provider-portal/campaign-commerce-schemas.ts`, `src/modules/provider-portal/campaign-commerce-etag.ts`, `tests/provider-portal/campaign-commerce-schema.test.ts`, `tests/provider-portal/campaign-commerce-etag.test.ts`, this handoff entry.
- **Implementation:** strict Zod create/update contracts for integer positive price/capacity values bounded by PostgreSQL INTEGER max; SAR create default and uppercase three-letter currencies; rejection of unknown/server-owned fields; server-derived available capacity with invariant checking; independent quoted strong `campaign-pricing:` and `campaign-capacity:` ETags using id/version/updatedAt and the shared strong `If-Match` parser. No Campaign ETag code was changed or reused for commerce tags.
- **TDD evidence:** RED focused run failed as expected because both new modules were absent (2 failed suites, 0 tests); GREEN `pnpm vitest run tests/provider-portal/campaign-commerce-schema.test.ts tests/provider-portal/campaign-commerce-etag.test.ts` → PASS (2 files, 11 tests).
- **Checks:** Task 1 migration regression → PASS (1 file, 4 tests); `pnpm lint` → PASS; `pnpm exec tsc --noEmit` → PASS; `git diff --check` → PASS. `pnpm exec prisma validate` was attempted but blocked before validation because `DATABASE_URL` is unavailable to Prisma config in this environment; no Prisma file was changed.
- **Self-review:** scope is limited to the four requested code/test files plus this handoff; no Task 3 files, Prisma schema, migration, API, service, or UI files changed. Untracked `tsconfig.tsbuildinfo` was generated by type-checking and remains preserved as an unrelated artifact.
- **Locks:** Task 2 files owned through the separate local commit; no push, merge, or main action.
- **Next exact action:** independent review of this Task 2 commit; do not start Task 3.

## P2-B Task 3 â€” Campaign commerce service/query layer â€” 2026-09-21

- **Owner:** Codex; **Status:** REVIEW locally; P2-B remains not DONE, Phase 2 remains 80%, and P2-C has not started.
- **Base:** `3f444482f3254f39e44cc356a6f8e66a4ea43b8b`; branch `ai/phase-2-p2b-campaign-commerce`.
- **Changed files:** `src/modules/provider-portal/campaign-commerce.ts`, `tests/provider-portal/campaign-commerce-service.test.ts`, this handoff entry. No API routes/UI/Prisma/migration/accommodation/transport/availability-window/booking files changed.
- **Implementation:** provider-context + `HAJJ_UMRAH` scoped price/capacity reads and writes; approved-provider lock; transactional Campaign ownership/status re-read; DRAFT-only writes; one-to-one deterministic conflicts; strict Task 2 schemas; independent resource ETags and CAS; server-owned `reservedCapacity=0` on create and derived availability; no Campaign mutation; audit actions and `PROVIDER_PORTAL`/`campaignType` metadata.
- **TDD evidence:** RED focused run failed because `campaign-commerce` was absent (1 failed suite, 0 tests). GREEN focused P2-B run passed: 3 files, 16 tests. Required Task 1 + P2-A regression run passed: 7 files, 75 tests. Coverage includes tenant/type scope, DRAFT/non-DRAFT, duplicate/stale/missing/no-op, capacity invariant, independent ETag rotation, audit metadata, version-zero creation, and absence of Campaign update writes (therefore no Campaign ETag/statusVersion/status/updatedAt mutation).
- **Checks:** `pnpm exec tsc --noEmit` PASS using the existing generated client; `pnpm lint` PASS; `git diff --check` PASS. `pnpm exec prisma generate` was blocked because `DATABASE_URL` is unavailable to Prisma config; live PostgreSQL validation/gate not run and not claimed. Untracked `tsconfig.tsbuildinfo` is preserved as pre-existing/generated workspace state.
- **Locks:** Task 3 files owned through the local commit below; no push, merge, or main action. Task 4 not started.
- **Next exact action:** independent review/QA of Task 3, then a separately authorized Task 4 only after review; preserve P2-B/Phase 2 status.

### Independent Task 3 review â€” 2026-09-21

- Initial review found one Important concurrency gap: mutations locked the approved provider but did not lock Campaign before status re-read. Fixed with transactional Campaign `FOR UPDATE` plus ownership/DRAFT re-read in `d4a4c62` working tree.
- Post-fix verification: 10 files / 91 tests passed; `pnpm exec tsc --noEmit`, `pnpm lint`, and `git diff --check` passed.
- No Critical or remaining Important findings. Minor: service uses a narrow `any` transaction boundary because local generated Prisma client is stale until `DATABASE_URL`-dependent generation; live PostgreSQL validation remains unavailable. No scope leakage or accommodation/transport regression observed.
- Task 3 acceptance is pending the separate fix commit below; Task 4 remains blocked/unstarted; Phase 2 remains 80%.

## P2-B Task 4 â€” Campaign commerce API routes â€” 2026-09-21

- **Owner:** Codex; **Status:** REVIEW/accepted locally; P2-B remains not DONE, Phase 2 remains 80%, and P2-C has not started.
- **Implementation commit:** `b361f40f5f0fb32a8533e253c83b73c1282ae580`.
- **Review-fix commit:** pending below; fixes the pricing read permission mismatch discovered during independent review.
- **Changed files:** campaign pricing/capacity API routes, thin commerce mutation security helper, narrow `providerApiError` 409 mapping, focused API/security tests, plus the Task 3 service permission correction. No Prisma/migration/UI/Task 5/P2-C changes.
- **Routes:** `GET/POST/PATCH /api/provider/services/campaign/[campaignId]/pricing`; `GET/POST/PATCH /api/provider/services/campaign/[campaignId]/capacity`. Responses are `{ price }`/`{ capacity }`, with strong resource ETags; POST returns 201.
- **Permission matrix:** pricing GET `VIEW_PRICING`; pricing POST/PATCH `MANAGE_PRICING`; capacity GET `VIEW_AVAILABILITY`; capacity POST/PATCH `MANAGE_AVAILABILITY`. Mutations enforce Trusted Origin + CSRF and reuse provider context/MFA behavior.
- **TDD/verification:** RED failed on missing route modules. Final focused/regression run: 16 files, 131 tests passed. `pnpm exec tsc --noEmit`, `pnpm lint`, and `git diff --check` passed. Live PostgreSQL/Prisma validation remains blocked by unavailable `DATABASE_URL`.
- **Independent review:** one Important wiring finding fixed; no Critical findings or remaining Important findings. No API/UI scope leakage or accommodation/transport regression observed.
- **Next exact action:** preserve Task 4 acceptance after the review-fix commit; Task 5 remains not started.

## P2-B Task 5 — Arabic/RTL Campaign commerce UI — 2026-09-21

- **Owner:** Codex; **Status:** REVIEW locally; P2-B remains not DONE, Phase 2 remains 80%, and P2-C has not started.
- **Base:** accepted Task 4 HEAD `98d9a97ed7388837a3dc2f4bff104465abe19695`; branch `ai/phase-2-p2b-campaign-commerce`.
- **Changed files:** `src/components/provider/campaign-commerce-form.tsx`, `src/app/provider/services/[kind]/[id]/page.tsx`, `tests/provider-portal/campaign-commerce-ui-acceptance.test.ts`, this handoff entry. No API/service/schema/migration or accommodation/transport changes.
- **Implementation:** separated Arabic RTL pricing and capacity sections integrated into existing Campaign detail; base identity/status/type/dates/details, Arabic program heading, `CampaignProgramEditor`, and P2-A DRAFT-only behavior preserved. Reads use `VIEW_PRICING`/`VIEW_AVAILABILITY`; writes require `MANAGE_PRICING`/`MANAGE_AVAILABILITY` plus DRAFT. Existing resources use PATCH with their own `If-Match`; absent resources use POST; returned ETags replace the independent local tag. Money uses integer minor units with explicit `step=1` and SAR default; reserved/available/server fields are not editable and available capacity is rendered server-derived. In-flight controls are disabled, success refreshes, and 400/403/409/412/428/500 map to Arabic safe messages.
- **TDD evidence:** RED focused run failed because the new commerce component was absent; after implementation and expectation alignment, GREEN `campaign-commerce-ui-acceptance.test.ts` passed 1 file / 4 tests.
- **Verification:** focused P2-B/P2-A regression run passed 8 files / 37 tests (Task 4 API/security, Task 3 service, Task 2 schema/ETag, Task 1 migration, Campaign UI, pricing UI). `pnpm exec tsc --noEmit` PASS; `pnpm lint` PASS with no errors/warnings after fix; `git diff --check` PASS. `DATABASE_URL` was not needed by these focused tests and no live PostgreSQL gate was run; do not claim database validation.
- **Self-review:** no booking/payment/package controls; no MANAGE_SERVICES-only commerce controls; no Task 6 work. Untracked `tsconfig.tsbuildinfo` remains preserved and is not part of the task.
- **Next exact action:** independent review/QA of Task 5 and one local commit; no push, merge, main, Task 6, or P2-C action.

### Task 5 fix round — 2026-09-21

- **Owner/status:** Codex; REVIEW locally. This is a fix round only; P2-B remains not DONE, Phase 2 remains 80%, and P2-C/Task 6 remain not started.
- **Review target:** `b969120`; addressed only the two Important findings: read readiness/error fail-closed behavior and runtime UI acceptance coverage.
- **Changed files:** `src/components/provider/campaign-commerce-form.tsx`, `tests/provider-portal/campaign-commerce-ui-acceptance.test.ts`, this handoff. Preserved P2-A Campaign detail/program behavior; no API/schema/migration/accommodation/transport changes.
- **Implementation:** per-resource readiness gates disable relevant controls until GET completion; read failures show safe Arabic feedback and block writes; per-resource ETags still drive POST/PATCH and refresh independently; a resource-scoped busy state blocks duplicate submits; non-DRAFT remains read-only.
- **Tests:** focused UI/API/ETag/mutation/program run passed 5 files / 38 tests; `pnpm exec tsc --noEmit`, `pnpm lint`, and `git diff --check` passed. Untracked `tsconfig.tsbuildinfo` was preserved and is not part of the task.
- **Next exact action:** independent QA/review and local fix commit only; do not start Task 6 or P2-C, push, merge, or mark P2-B DONE.

### Task 5 second fix round — 2026-09-21

- **Owner/status:** Codex; REVIEW locally after a second fix round. P2-B remains not DONE, Phase 2 remains 80%, and P2-C/Task 6 remain not started.
- **Review finding addressed:** replaced source-string/static-markup UI acceptance with executable pure behavior coverage. Extracted and used request/state helpers for permission/readiness gates, GET-driven POST/PATCH selection, independent If-Match headers, independent returned ETag replacement, Arabic-safe errors, and duplicate-submit prevention. Pricing and capacity read errors/readiness are now independent, so a pricing read failure does not disable capacity controls.
- **Changed files:** `src/components/provider/campaign-commerce-form.tsx`, `tests/provider-portal/campaign-commerce-ui-acceptance.test.ts`, this handoff. P2-A page/details/program remain untouched; no API/schema/migration/accommodation/transport/Task 6 changes.
- **Verification:** focused run passed 5 files / 28 tests (`campaign-commerce-ui-acceptance`, API, ETag, service, schema). `pnpm exec tsc --noEmit` passed; `pnpm lint` passed with no errors/warnings; `git diff --check` passed. Vitest required escalated filesystem permission because Vite writes `node_modules/.vite-temp`. `tsconfig.tsbuildinfo` remains untracked and preserved, not part of the task. No live PostgreSQL gate was run.
- **Next exact action:** create/preserve one separate local fix commit, then independent QA; do not push, merge, start Task 6/P2-C, or mark P2-B DONE.
- Task 5 acceptance-evidence fix (2026-09-21): Codex, REVIEW locally; P2-B remains not DONE, Phase 2 remains 80%, and P2-C/Task 6 remain not started. Based on cumulative Task 5 HEAD 23ccfed on ai/phase-2-p2b-campaign-commerce.
- Addressed all four Important findings: executable Arabic mapping assertions for HTTP 400/403/409/412/428/500; executable draft=false read-only behavior; independent pricing/capacity read-failure controls; stronger component behavior verification through an executable pure render model used by the component, without adding a dependency.
- Changed only src/components/provider/campaign-commerce-form.tsx, tests/provider-portal/campaign-commerce-ui-acceptance.test.ts, and this handoff. No API routes, services, schemas, Prisma/migrations, accommodation/transport, P2-C, or Task 6 files changed.
- TDD evidence: RED focused run failed exactly 3 new tests because the two new helpers were absent (5 existing tests passed). GREEN focused UI run passed 1 file / 8 tests.
- Verification: focused P2-B/P2-A regression passed 8 files / 43 tests; pnpm exec tsc --noEmit PASS; pnpm lint PASS; git diff --check PASS. Vitest required escalated filesystem permission because Vite writes node_modules/.vite-temp. DATABASE_URL/unavailable PostgreSQL and browser runtime limitations remain; no live DB/browser gate claimed.
- Next: create one local fix commit, then independent QA/review. Do not push/merge/main, start Task 6/P2-C, or mark P2-B DONE.

### Task 5 remaining Important fix — actual React markup coverage (2026-09-21)

- **Owner/status:** Codex; REVIEW locally. P2-B remains not DONE, Phase 2 remains 80%, and Task 6/P2-C remain not started.
- **Finding addressed:** replaced the remaining model-only UI evidence with executable `react-dom/server` rendering of the actual `CampaignCommerceForm`; no browser interaction coverage is claimed.
- **Changed files:** `tests/provider-portal/campaign-commerce-ui-acceptance.test.ts`, this handoff. No production/API/service/schema/Prisma/migration/accommodation/transport files changed.
- **Coverage:** representative permitted DRAFT markup asserts RTL, both commerce sections, actual forms/fields, and initial read-readiness disabled attributes; non-DRAFT markup asserts read-only omission of editors; permission markup asserts only the allowed section/control is emitted.
- **TDD:** RED reached the actual component and failed on the initial incorrect disabled-count assertion (expected 3, actual 5); corrected the assertion to match the existing markup. GREEN focused UI run: 1 file, 11 tests passed.
- **Checks:** focused P2-B regression passed: 8 files / 55 tests; `pnpm exec tsc --noEmit` passed; `pnpm lint` passed with no errors; `git diff --check` passed. Vitest needed escalated filesystem permission because Vite writes `node_modules/.vite-temp`; live PostgreSQL and browser runtime gates remain unavailable/not claimed.
- **Commit/branch:** one local fix commit on `ai/phase-2-p2b-campaign-commerce` (final SHA is reported by `git log -1`); no push or merge.
- **Next exact action:** independent QA/review of this local fix commit; leave Task 5 in REVIEW. Do not push/merge/main, start Task 6/P2-C, or mark P2-B DONE.
- **Task 6 handoff (2026-09-21):** Owner Codex; status REVIEW locally. Base accepted Task 5 final `46c8924`; branch `ai/phase-2-p2b-campaign-commerce`. P2-B remains not DONE, Phase 2 remains 80%, and P2-C has not started. No push, merge, branch switch, main, Task 7/8, or P2-C action.
- Changed only `tests/provider-portal/campaign-commerce-api-security.test.ts`, `tests/provider-portal/campaign-commerce-service.test.ts`, and `src/modules/provider-portal/api.ts`. Added regression coverage for Trusted Origin/CSRF fail-closed ordering, cross-resource ETag rejection without write/audit, duplicate-create failure without audit, and safe capacity invariant mapping. Existing focused coverage covers campaign commerce tenant/type/non-enumerating 404, exact VIEW/MANAGE permissions and MFA context, 428/412/no-op/ETag, server-owned fields, DRAFT lifecycle, derived capacity, audit hygiene, accommodation/transport security, P2-A Campaign/program/security, and Task 5 UI acceptance.
- TDD evidence: RED showed 1 expected failure (capacity invariant mapped 500 instead of 409; 3 neighboring tests passed). Smallest fix applied in `providerApiError`; GREEN focused run passed 17 files / 145 tests. Separate commits: `7b1da1c` test commit; `f87ffb8` real defect fix commit.
- Checks: Node `v22.23.2`, pnpm `11.19.0`; focused P2-B/P2-A/accommodation/transport/security run PASS (17 files / 145 tests); `pnpm exec tsc --noEmit` PASS; `pnpm lint` PASS; `git diff --check` PASS. Vitest needed escalated permission for Vite `node_modules/.vite-temp`; `tsconfig.tsbuildinfo` remains untracked and preserved.
- No Prisma/schema/migration or CI changes were needed. `DATABASE_URL` remains unavailable/invalid; no live PostgreSQL 17 PASS, CI, Preview, browser smoke, or production-readiness claim is made. Next exact action: independent QA/review of Task 6 commits, then separately authorized Task 7; preserve P2-B not DONE and P2-C not started.

## P2-B Task 7 — PostgreSQL 17 Campaign commerce release gate — 2026-09-22

- **Owner/status:** Codex; REVIEW locally. P2-B remains not DONE, Phase 2 remains 80%, and P2-C/Task 8 closure work has not started.
- **Base/final branch:** accepted Task 6 final HEAD `65d97fb`; `ai/phase-2-p2b-campaign-commerce`. No push, merge, PR, main, or production access.
- **Changed files:** `scripts/e2e-provider-campaign-gate.mjs`, `.github/workflows/ci.yml`, and this handoff. No Prisma schema/migration or application production code changed.
- **Gate additions:** run-keyed commerce permissions and data; PostgreSQL RLS/direct-grant checks; pre-create absent pricing/capacity reads; exact commerce CRUD with 201/409/428/412 mappings; independent strong price/capacity ETags; Campaign ETag non-rotation; cross-tenant and wrong-provider-type non-enumerating 404; server-owned reserved/available fields; DB-controlled reserved-capacity invariant mapped to 409; audit metadata/actions; DRAFT-only post-submit rejection; accommodation/transport assertions preserved; cleanup of generated Campaign/commerce/audit/accommodation/transport/membership/user rows. The existing `PROVIDER_CAMPAIGN_GATE: PASS` marker remains success-only.
- **TDD/static evidence:** baseline static contract check RED because the accepted Task 6 gate lacked `CampaignPrice`, `CampaignCapacity`, commerce audit/invariant assertions, and hardening helper; current static check GREEN; `node --check scripts/e2e-provider-campaign-gate.mjs` PASS.
- **Checks:** Node `v22.23.2`, pnpm `11.19.0` in a new PowerShell session; focused P2-B/P2-A/security/regression run PASS (19 files, 159 tests); `pnpm exec tsc --noEmit` PASS; `pnpm lint` PASS; `git diff --check` PASS. Live gate attempt is **BLOCKED exactly**: `DATABASE_URL` is unavailable, so the script exited before DB connection/assertions with `Error: DATABASE_URL is required`; no `PROVIDER_CAMPAIGN_GATE: PASS` marker was emitted. PostgreSQL 17 live schema/RLS/audit/invariant evidence therefore remains unavailable locally.
- **CI wiring:** renamed the existing step to `E2E Provider Campaign P2-A/P2-B commerce gate`; PostgreSQL 17 service, migration/lint/test/build gates, existing app startup, and failure log dumping are preserved.
- **Known limitations/remaining Task 8 evidence:** CI execution, isolated PostgreSQL 17 PASS marker, Vercel Preview readiness, and manual Preview commerce smoke/cleanup remain outstanding. Do not mark P2-B DONE or raise Phase 2 above 80% until those release-evidence items are real.
- **Next exact action:** independent review of this Task 7 commit, then separately authorized Task 8 only; do not begin P2-C.

### Task 7 fix round — 2026-09-22

- **Owner/status:** Codex; REVIEW locally on `ai/phase-2-p2b-campaign-commerce`. Fix round only; Task 8/P2-C, push, merge, and main remain untouched.
- **Base:** user-specified review-fix base `a35bcf3`.
- **Changed files:** `scripts/e2e-provider-campaign-gate.mjs`, `tests/provider-portal/campaign-commerce-gate-contract.test.ts`, and this handoff. No Prisma schema/migration or application production code changed.
- **Fixes:** the existing gate now uses transactional permission revoke/restore checks for exact `VIEW_PRICING`, `MANAGE_PRICING`, `VIEW_AVAILABILITY`, and `MANAGE_AVAILABILITY` denial; checks cross-tenant and wrong-provider-type 404 reads for both price and capacity; rejects `reservedCapacity` and `availableCapacity` on capacity POST/PATCH with 400; and the static contract test preserves P2-A markers, the P2-B gate wiring, the success-only marker/cleanup/blocked behavior, and PostgreSQL 17 CI.
- **Hardening:** live PostgreSQL checks retain RLS/direct-grant assertions. No stronger uniqueness/FK/CHECK/default/revoke assertions were added without a live PostgreSQL connection; no false local claim is made.
- **TDD evidence:** contract test RED failed on the missing new gate assertions; after the minimal gate changes, GREEN passed 1 file / 2 tests. Focused P2-B/P2-A regression passed 8 files / 49 tests. `node --check`, `pnpm exec tsc --noEmit`, `pnpm lint`, and `git diff --check` passed.
- **Live result:** `DATABASE_URL` was unset; live gate is BLOCKED before connection with `DATABASE_URL is required`, and no `PROVIDER_CAMPAIGN_GATE: PASS` was emitted. No PostgreSQL 17 live claim.
- **Next exact action:** create separate local fix commit(s) for this round, then independent QA. Do not start Task 8/P2-C, push, merge, or main.

### Task 7 remaining Important cleanup-contract fix — 2026-09-22

- **Owner/status:** Codex; REVIEW locally on `ai/phase-2-p2b-campaign-commerce`. Fix only; Task 8/P2-C, push, merge, and main remain untouched.
- **Base:** `c224374`.
- **Changed files:** `scripts/e2e-provider-campaign-gate.mjs`, `tests/provider-portal/campaign-commerce-gate-contract.test.ts`, and this handoff. No Prisma schema/migrations, CI, or unrelated files changed.
- **Fix:** added explicit transactional cleanup DELETE statements for synthetic `CampaignPrice`, `CampaignCapacity`, and `CampaignProgramDay` rows before existing Campaign and related fixture cleanup. Contract coverage now asserts P2-B cleanup markers plus existing fixture cleanup markers, while preserving P2-A/P2-B/PG17/PASS/blocked assertions and single live gate behavior.
- **TDD evidence:** RED: contract test failed because `DELETE FROM "CampaignPrice"` was absent. GREEN: contract test passed 1 file / 2 tests.
- **Checks:** Node `v22.23.2`, pnpm `11.19.0`; relevant regression passed 7 files / 35 tests; `node --check scripts/e2e-provider-campaign-gate.mjs` passed; `pnpm exec tsc --noEmit` passed; `pnpm lint` passed; `git diff --check` passed.
- **Live result:** BLOCKED exactly because `DATABASE_URL` is unset; gate exited with `Error: DATABASE_URL is required`, and no `PROVIDER_CAMPAIGN_GATE: PASS` marker was emitted.
- **Remaining minor/cannot-verify:** isolated PostgreSQL 17 live gate, CI execution, Preview readiness/smoke, and production cleanup verification remain unavailable locally. Existing untracked `tsconfig.tsbuildinfo` was preserved.
- **Next exact action:** independent QA/review of this one local fix commit; do not start Task 8/P2-C or push/merge.

### Task 7 remaining Important cleanup-contract assertion fix — 2026-09-22

- **Owner/status:** Codex; REVIEW locally on `ai/phase-2-p2b-campaign-commerce`. Fix only; Task 8/P2-C, push, merge, and main remain untouched.
- **Base:** `d22aa17`.
- **Changed files:** `tests/provider-portal/campaign-commerce-gate-contract.test.ts` and this handoff. No live gate implementation, Prisma schema/migrations, CI, or unrelated files changed.
- **Fix:** added the missing explicit contract assertion for `DELETE FROM "CampaignProgramDay"`, alongside the existing CampaignPrice/CampaignCapacity and fixture cleanup/finalization assertions. P2-A/P2-B/PG17/PASS marker and blocked-behavior assertions remain preserved.
- **TDD evidence:** a separate RED run was not practical because the live gate already contained the correct ProgramDay cleanup statement at the base; after adding the missing assertion, GREEN passed 1 file / 2 tests. The first sandboxed attempt was blocked by Vite `EPERM` writing `node_modules/.vite-temp`; the escalated rerun passed.
- **Checks:** Node `v22.23.2`, pnpm `11.19.0`; contract test passed 1 file / 2 tests; relevant regression passed 7 files / 45 tests; `node --check scripts/e2e-provider-campaign-gate.mjs` passed; `pnpm exec tsc --noEmit` passed after allowing the existing untracked `tsconfig.tsbuildinfo` write; `pnpm lint` passed; `git diff --check` passed. The initial sandboxed tsc attempt hit the same file's `EPERM` and was not a code failure.
- **Live result:** not run in this fix round; the known live gate limitation remains `DATABASE_URL` unavailable, so no PostgreSQL 17 or `PROVIDER_CAMPAIGN_GATE: PASS` claim is made.
- **Commit/branch:** local fix commit `5505ae4` on `ai/phase-2-p2b-campaign-commerce`; no push or merge.
- **Next exact action:** independent QA/review of this one local fix commit. Do not start Task 8/P2-C or push/merge.

### CampaignPrice DOM input-boundary fix — 2026-09-22

- **Owner/status:** Codex; REVIEW/QA on `ai/phase-2-p2b-campaign-commerce`. P2-B remains not DONE and Phase 2 remains 80%; P2-C/closure untouched.
- **Base:** user-specified HEAD `e3142fdd242333d8223d2644869457155336a5c1`.
- **Changed files:** `src/components/provider/campaign-commerce-form.tsx`, `tests/provider-portal/campaign-commerce-ui-acceptance.test.ts`, this handoff. Existing untracked `tsconfig.tsbuildinfo` preserved.
- **Root cause:** the rendered CampaignPrice control used `type="number"`; browser number-input parsing/normalization can discard Arabic-localized digits/decimal text before the submit handler's `FormData` reaches `parseCampaignPrice`. API/service/ETag/auth semantics were not involved.
- **Fix:** changed only the price editor input boundary to `type="text" inputMode="decimal"`; preserved required/accessibility attributes, major-unit display, FormData submit path, localized parser normalization, integer minor-unit payload, validation, current `If-Match`, response/reload/version/audit semantics.
- **TDD:** RED focused UI acceptance run failed 1 test because rendered markup contained `type="number"`; GREEN passed 34/34 after the minimal fix. Existing parser/request assertions continue to prove Arabic-localized `٣٠٠٫٥٠` → `30050`, ASCII `300.50`, PATCH/current ETag, and integer body behavior. This environment has no authenticated provider browser/database fixture, so no real Playwright/browser submit, HTTP 200/reload/version/audit claim is made.
- **Checks:** Node 22 / pnpm 11; focused commerce UI/API/security/schema/ETag/service/mutation regression passed 11 files / 108 tests; `pnpm exec tsc --noEmit`, `pnpm lint`, and `git diff --check` passed. Browser/CI/Vercel/live PostgreSQL evidence unavailable.
- **Next exact action:** commit this narrow fix separately and push normally; verify exact remote SHA if access permits. Do not merge/main, close P2-B, raise Phase 2, or start P2-C.

### Task 8 narrow CI route-slug fix — 2026-09-22

- **Owner/status:** Codex; REVIEW/QA on `ai/phase-2-p2b-campaign-commerce`. P2-B remains not DONE, Phase 2 remains 80%, and P2-C has not started.
- **Base:** user-specified pushed HEAD `6700082bf265a11cd738eceb6cfc851d59feef63`.
- **TDD RED:** `pnpm vitest run tests/provider-portal/campaign-route-layout.test.ts` under Node `v22.23.2` / pnpm `11.19.0` failed as expected: received `["[campaignId]", "[serviceId]"]`, expected `["[serviceId]"]`. Initial sandbox attempt hit Vite `EPERM` on `node_modules/.vite-temp`; escalated rerun produced the expected assertion failure.
- **Changed/moved:** moved `src/app/api/provider/services/campaign/[campaignId]/pricing/route.ts` and `.../[campaignId]/capacity/route.ts` to the matching `[serviceId]` directories; handlers now read `params.serviceId` and pass it as the Campaign id. Updated `tests/provider-portal/campaign-commerce-api.test.ts` imports/context params. Added `tests/provider-portal/campaign-route-layout.test.ts`; it asserts the single dynamic directory, commerce children, program-days, and absent `[campaignId]` sibling.
- **GREEN/checks:** route-layout plus Task 4 commerce API/security/service/schema/ETag, Task 5 UI, Task 6 mutation/security/regression, P2-A campaign API/security/program/schema/UI, and gate-contract tests passed: 13 files / 98 tests. `pnpm exec tsc --noEmit` PASS; `pnpm lint` PASS (one Git LF→CRLF warning only); `git diff --check` PASS.
- **Build blocker:** `pnpm build` was run with Node `v22.23.2` / pnpm `11.19.0` and stopped in `prisma generate` because `DATABASE_URL` is unavailable (`PrismaConfigEnvError: Cannot resolve environment variable: DATABASE_URL`). No local PostgreSQL, browser, or Preview evidence is claimed.
- **Unrelated artifact:** existing untracked `tsconfig.tsbuildinfo` preserved and excluded from the task.
- **Next exact action:** create one separate commit with `fix: align campaign commerce route slug with P2-A`, push normally, verify remote/CI/Vercel by exact SHA, and report unavailable live/browser evidence honestly. Do not mark P2-B DONE, raise Phase 2, merge, modify main, or start P2-C.

### Task 8 cleanup-contract fix — 2026-09-22

- **Owner/status:** Codex; REVIEW/QA on `ai/phase-2-p2b-campaign-commerce`. P2-B remains not DONE, Phase 2 remains 80%, and P2-C has not started.
- **Base:** pushed HEAD `5777a59fe749610ac146b31e39b4fd117a7db035` / PR #45.
- **Changed files:** `scripts/e2e-provider-campaign-gate.mjs`, `tests/provider-portal/campaign-commerce-gate-contract.test.ts`, and this handoff only. No product code, Prisma, migration, CI, or route changes.
- **TDD evidence:** RED contract run failed on the missing synthetic `actorUserId` cleanup assertion. GREEN contract run passed 1 file / 2 tests.
- **Fix:** parameterized AuditLog cleanup now covers synthetic provider IDs plus `ids.owner`/`ids.otherOwner` actor IDs before ProviderOrganization/User deletion; main and cleanup errors are captured, DB close is attempted, errors are rethrown, and `PROVIDER_CAMPAIGN_GATE: PASS` is printed only after cleanup succeeds.
- **Local checks:** focused P2-B regression passed 17 files / 136 tests; Node 22.23.2 / pnpm 11.19.0 `tsc --noEmit`, lint, `git diff --check`, and `node --check scripts/e2e-provider-campaign-gate.mjs` passed. Existing untracked `tsconfig.tsbuildinfo` preserved.
- **Commit/push:** cleanup fix committed as `56e47e7` (`fix: enforce campaign gate cleanup`) and pushed normally to `origin/ai/phase-2-p2b-campaign-commerce`.
- **Live/release evidence:** GitHub Actions/Vercel verification is unavailable in this environment: GitHub API returned 404 for the repository and `gh` is not installed. PostgreSQL 17 gate, browser smoke, `PROVIDER_CAMPAIGN_GATE: PASS`, and absence of `AuditLog_actorUserId_fkey` cleanup errors therefore remain unverified. Do not claim them.
- **Next exact action:** obtain authenticated GitHub/Vercel access and verify exact pushed SHA `56e47e7`, including PostgreSQL17 migration, browser smoke, Campaign P2-A/P2-B gate, cleanup ordering/marker, and cleanup-log absence. Keep P2-B not DONE and Phase 2 at 80%; do not merge, modify main, or start P2-C.

### Provider login client fix — 2026-09-22

- **Owner/status:** Codex; REVIEW/QA on `ai/phase-2-p2b-campaign-commerce`. P2-B remains not DONE, Phase 2 remains 80%, and P2-C/closure work remains untouched.
- **Base:** user-specified `bace401`.
- **Changed files:** `src/components/provider/provider-login-form.tsx`, `tests/provider-portal/provider-login-form.test.ts`, and this handoff only. Existing untracked `tsconfig.tsbuildinfo` was preserved.
- **Fix:** captured `event.currentTarget` data synchronously via `Object.fromEntries(new FormData(form))` before awaiting `getCsrfToken()`, then posted to `/api/auth/login`; existing CSRF header, auth response handling, MFA routing, password/backend semantics, and error behavior are preserved.
- **Regression/TDD:** RED failed because the submission helper was absent; GREEN proves CSRF async delay does not lose email/password data and the request reaches `/api/auth/login` after CSRF resolves.
- **Checks:** Node `v22.23.2`, pnpm `11.19.0`; focused auth/provider/UI run passed 8 files / 50 tests; `pnpm exec tsc --noEmit` passed; `pnpm lint` passed; `git diff --check` passed. Vitest/checks required escalated permission because Vite writes `node_modules/.vite-temp`.
- **Next exact action:** commit this provider-login fix separately and push normally; report exact commit/push status and any available CI/Vercel verification. Do not merge, modify `main`, close P2-B, or start P2-C.

### Task 5 narrow campaign commerce empty-read client fix — 2026-09-22

- **Owner/status:** Codex; REVIEW/QA on `ai/phase-2-p2b-campaign-commerce`. P2-B remains not DONE and Phase 2 remains 80%; no P2-C/closure work.
- **Base:** `f022e7b11660156c35d29597b9f9ea0c7a5e2ff0`.
- **Changed files:** `src/components/provider/campaign-commerce-form.tsx`, `tests/provider-portal/campaign-commerce-ui-acceptance.test.ts`, and this handoff only. Existing untracked `tsconfig.tsbuildinfo` preserved.
- **Fix:** only pricing/capacity GET 404 is treated as empty one-to-one state (`null`, empty ETag, ready, no error); 200 keeps data/ETag, other non-2xx keeps the Arabic load error without raw `NOT_FOUND`; existing resources still PATCH and empty resources POST, with existing DRAFT/MANAGE UI gating preserved. No API/service behavior changed.
- **TDD:** RED focused UI run failed 4 new tests because `getCommerceReadResult` was absent; GREEN focused UI run passed 1 file / 15 tests.
- **Checks:** Node `v22.23.2`, pnpm `11.19.0`; focused commerce/UI/security/provider regression passed 20 files / 164 tests; `pnpm exec tsc --noEmit`, `pnpm lint`, and `git diff --check` passed. Vitest/tsc required escalated permission for cache writes; no live PostgreSQL/browser claim.
- **Next exact action:** commit separately as `fix: handle empty campaign commerce reads`, push normally, verify remote SHA, then report CI/Vercel only if exact-SHA evidence is available. Do not merge/main/close P2-B.

### Task 5 UI money-boundary fix — 2026-09-22

- **Owner/status:** Codex; REVIEW/QA on `ai/phase-2-p2b-campaign-commerce`. P2-B remains not DONE and Phase 2 remains 80%; P2-C/closure work untouched.
- **Changed files:** `src/components/provider/campaign-commerce-form.tsx`, `tests/provider-portal/campaign-commerce-ui-acceptance.test.ts`, and this handoff. Existing untracked `tsconfig.tsbuildinfo` preserved; no API/schema/ETag changes.
- **Fix:** stored `CampaignPrice.amount` remains integer minor SAR units; UI formats 25000/25050/1 as 250.00/250.50/0.01 SAR, parses valid major-unit input with at most two decimals using safe integer arithmetic, rejects invalid/zero/negative/NaN/Infinity input, and pre-fills existing values in major units. POST/PATCH and ETag semantics remain unchanged.
- **TDD:** RED focused UI run failed 17 new money-boundary tests; GREEN passed 32/32.
- **Checks:** Node `v22.23.2`, pnpm `11.19.0`; focused UI/API/security regression passed 10 files / 102 tests; `pnpm exec tsc --noEmit`, `pnpm lint`, and `git diff --check` passed. Vitest/checks required escalated permission because Vite writes `node_modules/.vite-temp`.
- **Next exact action:** commit separately as `fix: format campaign price minor units`, push normally, report exact local commit/push result and any remote checks available. Do not merge/main/close P2-B.
- **Task 6 confirmed CampaignPrice update failure (2026-09-22):** Owner/status Codex; REVIEW/QA on `ai/phase-2-p2b-campaign-commerce`; P2-B remains not DONE and Phase 2 remains 80%; no P2-C/closure work.
- **Base/changed files:** Base `468450b`; changed `src/components/provider/campaign-commerce-form.tsx`, `tests/provider-portal/campaign-commerce-ui-acceptance.test.ts`, and this handoff. Existing untracked `tsconfig.tsbuildinfo` preserved.
- **Root cause:** the price submit handler silently returned when `parseCampaignPrice` returned `null`; Arabic-Indic digits and Arabic decimal separator were rejected, so no PATCH, CSRF request, or server status was reached. This was client parsing/validation, not ETag, If-Match, auth, concurrency, or API 400/412/428.
- **Fix/TDD:** normalize Arabic-Indic and Eastern Arabic-Indic digits plus `٫`, retain safe integer minor-unit parsing, and show an Arabic validation error. RED failed 2 focused UI-equivalent tests; GREEN passed 34/34, including existing `25000`, PATCH `amount: 30050` with current strong ETag, and validation coverage. Create/PATCH, stale/missing ETag, and no-op semantics are unchanged.
- **Checks/commit/push:** focused commerce UI/API/security/schema/ETag/service/mutation regression passed 11 files / 108 tests; UI regression passed 34/34; Node22/pnpm11 `tsc --noEmit`, lint, and diff-check passed. Committed separately as `ef7d107` (`fix: handle localized campaign price updates`) and pushed normally; remote branch resolves to `ef7d107a055d5cdee089eb0b3cab9aec95877e81`. No live PostgreSQL/browser/CI/Vercel claim; keep P2-B not DONE.
### Narrow transport-safe strong ETag fix — 2026-09-22

- Owner/status: Codex; REVIEW/QA on `ai/phase-2-p2b-campaign-commerce`. P2-B remains not DONE; Phase 2 remains 80%; no merge/main/P2-C closure.
- Base: user-specified pushed HEAD `a454ac7f16837daf4645a42c8c0c9a3295c9c560`.
- Changed files: Campaign pricing/capacity API routes, `src/components/provider/campaign-commerce-form.tsx`, API/UI acceptance tests, and this handoff. Existing untracked `tsconfig.tsbuildinfo` preserved.
- Fix: standard `ETag` is unchanged; pricing/capacity GET/POST/PATCH also return `X-Resource-ETag` with the exact strong application token. The form prefers that header, falls back only to an already-strong quoted standard token, never upgrades `W/`, and fails closed with the existing Arabic reload/precondition message when no strong token exists. Empty strong tokens never produce PATCH `If-Match`.
- TDD: RED 7 failures (5 missing resource headers, 2 missing client helper); GREEN focused run 2 files/42 tests. Regression GREEN 14 files/117 tests.
- Checks: Node `v22.23.2`, pnpm `11.19.0`; `pnpm exec tsc --noEmit`, `pnpm lint`, and `git diff --check` passed. No live PostgreSQL/browser/CI/Vercel claim.
- Next exact action: commit this narrow fix separately and push normally; report exact commit/final HEAD and push status. Keep P2-B not DONE and Phase 2 at 80%.

### Narrow commerce cache/strong-token integration fix - 2026-09-22

- Owner/status: Codex; REVIEW/QA on `ai/phase-2-p2b-campaign-commerce`. P2-B remains not DONE; Phase 2 remains 80%; no merge/main/P2-C closure.
- Base: user-specified pushed HEAD `c30c0c19e46af19270994938a0d96db8a3a785a3`.
- Changed files: pricing/capacity GET routes, `src/components/provider/campaign-commerce-form.tsx`, commerce API/UI acceptance tests, and this handoff. Existing untracked `tsconfig.tsbuildinfo` preserved.
- Fix: pricing and capacity GET responses now set `Cache-Control: private, no-store`; client commerce GETs use `cache: "no-store"`; POST/PATCH responses use the existing strong-token resolver preferring `X-Resource-ETag`, accepting only already-strong standard `ETag`, never upgrading `W/`, and clearing the stored token when no strong token is supplied so the next PATCH omits `If-Match` and fails closed with 428.
- TDD: RED focused run failed 3 assertions (both GET cache headers and weak-only token retention); GREEN focused run passed 2 files / 48 tests. Added coverage for cached/304 reads, pricing/capacity consecutive strong If-Match, weak-only fail-closed, and no-store read options. Existing regression coverage retains stale strong 412 and missing If-Match 428.
- Checks: Node `v22.23.2`, pnpm `11.19.0`; focused commerce/UI/API/security regression passed 11 files / 116 tests; `pnpm exec tsc --noEmit` passed; `pnpm lint` passed; `git diff --check` passed. Initial sandbox test attempt hit Vite `EPERM` on `node_modules/.vite-temp`; escalated reruns passed.
- Live/release evidence: PostgreSQL 17, browser smoke, CI, and Vercel verification unavailable locally; no such claims made.
- Next exact action: commit this fix separately and push normally; report exact commit/final HEAD and push status. Keep P2-B not DONE and Phase 2 at 80%.

### Narrow empty-read strong-token fix - 2026-09-22

- Owner/status: Codex; REVIEW/QA on `ai/phase-2-p2b-campaign-commerce`. P2-B remains not DONE; Phase 2 remains 80%; no merge/main/P2-C closure.
- Base: user-specified pushed HEAD `6a46e0c495e14ecc0d62173c02a1e720424fcae0`.
- Changed files: `src/components/provider/campaign-commerce-form.tsx`, `tests/provider-portal/campaign-commerce-ui-acceptance.test.ts`, and this handoff. Existing untracked `tsconfig.tsbuildinfo` preserved.
- Fix: pricing/capacity 404 reads now return empty create-ready state with `etag: ""` and `error: ""`; successful existing 2xx reads with data require a strong `X-Resource-ETag`; missing/weak-only resource token remains fail-closed with 428; existing 200 with resource token is ready.
- TDD: RED focused UI run failed 4 new assertions (404 incorrectly returned 428; 200 standard-only token incorrectly passed). GREEN focused commerce UI/API/security regression passed 10 files / 116 tests.
- Checks: Node `v22.23.2`, pnpm `11.19.0`; `pnpm exec tsc --noEmit`, `pnpm lint`, and `git diff --check` passed. Initial sandboxed Vitest hit Vite cache `EPERM`; escalated reruns were used. No live PostgreSQL/browser/CI/Vercel claim.
- Next exact action: commit separately and push normally; report exact commit/final HEAD/push status. Keep P2-B not DONE and Phase 2 at 80%.

### P2-B documentation-only closure — 2026-09-22

- **Owner/status:** Codex; documentation-only closure on `ai/phase-2-p2b-campaign-commerce`. P2-B **DONE** on implementation HEAD `cca77e369f6715ceb6406fc96c1a10fac93f8207`; no production behavior, tests, schema, routes, `main`, merge, or P2-C implementation changed.
- **Verified closure evidence supplied:** GitHub CI **#231 SUCCESS** on `cca77e3`; isolated PostgreSQL migration **PASS**; tests/build/browser/security/P2-A/P2-B gates **PASS**; Vercel Preview **SUCCESS** on the same HEAD; manual Preview smoke **PASS** for Arabic/RTL campaign, Program Days, pricing create/persistence/minor-unit display/PATCH `30050=300.50`/`version=2`/audits, strong `X-Resource-ETag`, capacity `40->50` with `reserved=0`, `available=40->50`, `version=1`, audit, read-only permissions, non-DRAFT lock, and accommodation/transport regression.
- **Exact zero-row cleanup list:** `CampaignPrice`, `CampaignCapacity`, `CampaignProgramDay`, `AuditLog`, `Campaign`, `Accommodation`, `TransportService`, `ProviderMembershipPermission`, `ProviderMembership`, `ProviderOrganization`, `User`.
- **Documentation changed:** `AI-HANDOFF.md`, `PROJECT-PROGRESS.md`, `docs/implementation/PHASE2-PROVIDER-AUDIT-2026-09-20.md`, and `docs/superpowers/plans/2026-09-21-hajj-umrah-campaign-commerce.md` only.
- **Progress:** Phase 2 is now **85%** with **15%** remaining, preserving the existing project accounting rule. Next package is **P2-C Members, roles and permissions self-service**; it is next only and has not started. This does not imply merge to `main`.
- **Closure checks:** pending in this documentation commit: `git diff --check`, docs consistency tests if present, independent documentation self-review, push, and exact closure-commit CI/Vercel verification.

## P2-C documentation closure — 2026-09-23

- **Status:** P2-C Members, roles and permissions self-service **DONE** on implementation HEAD `f1b763c5ac2dfa2e72eaf8c5603a9729c37f23af`; Phase 2 moves **85% -> 90%**. P2-D has not started. No merge to `main` is authorized.
- **Final fixes before closure:** `9c8a754` aligned member-management UI authority with server rules; `f1b763c` moved optimistic member concurrency to `x-provider-member-version` so Vercel/intermediaries cannot consume the application precondition.
- **Fresh local evidence on `f1b763c`:** focused member/security checks PASS; broader provider/security regression PASS (37 files / 268 tests); TypeScript PASS; lint PASS; `git diff --check` PASS; full test suite PASS (**68 files / 409 tests**).
- **Remote release evidence:** GitHub CI **#236 SUCCESS** on `f1b763c`, including isolated PostgreSQL migration, lint/test/build, Mobile/Expo checks, Playwright, Release Gate 4, customer/admin E2E, Provider Portal E2E, Campaign P2-A/P2-B gate, and Release Gate 3 security. Vercel deployment status is SUCCESS on the same SHA.
- **Manual Preview smoke:** PASS on the exact implementation code for OWNER/ADMIN/MANAGER/STAFF; OWNER/ADMIN MFA, pre-MFA write denial, member list safe projection, cross-tenant 404, missing CSRF and untrusted Origin rejection, attach existing user, missing/stale member version rejection, role change, activate/deactivate, ADMIN target boundaries, MANAGER read-only/fail-closed mutation, STAFF hidden/fail-closed member surface, and final UI authority alignment all passed.
- **Cleanup:** direct Preview SQL check for prefix `p2c-smoke-20260923-0948` returned zero rows in `User`, `ProviderOrganization`, `ProviderMembership`, `ProviderMembershipPermission`, and `AuditLog`.
- **Independent whole-branch review:** no Critical or Important findings. Minor hardening only: malformed `x-provider-member-version` may map to generic 500 rather than 400, and a truly concurrent duplicate attachment may rely on the database unique constraint and return generic 500 for the losing request instead of stable 409. Neither bypasses authorization, tenant isolation, or sensitive-field boundaries.
- **Next exact action:** keep PR #46 unmerged; after this documentation-only closure commit is pushed and verified, P2-D may be planned separately when authorized.

## P2-D documentation closure — 2026-09-23

- **Status:** P2-D Provider profile self-service **DONE** on implementation HEAD `4d5e543f9894c99e6e8b2181814ca7ec30ebf9c2`; Phase 2 moves **90% -> 93%**. No merge to `main` is authorized.
- **Delivered:** provider-owned edits for `displayName`, `subtype`, `contactEmail`, and `contactPhone`; legal/type/approval fields remain read-only; `MANAGE_PROFILE` writes preserve MFA, Trusted Origin, CSRF, tenant isolation, and `x-provider-profile-version` concurrency; safe profile/document audits; document/license metadata submission starts `PENDING`; Arabic/RTL account UI; no binary upload or new Prisma migration.
- **Final hardening fixes:** calendar-date validation (`269c462`), expiry-date ordering (`49f5eba`), and explicit pre-MFA profile assertion in the existing PostgreSQL release gate (`4d5e543`).
- **Focused verification:** profile schema/service/API/gate suite **4 files / 29 tests PASS**; TypeScript PASS; lint PASS; `node --check scripts/e2e-provider-campaign-gate.mjs` PASS; `git diff --check` PASS.
- **Remote release evidence:** GitHub Actions CI **#243 SUCCESS** for the PR merge ref generated from P2-D HEAD `4d5e543`; all **75 test files / 444 tests PASS**, isolated PostgreSQL migrations PASS, build PASS, Mobile/Expo checks PASS, Playwright PASS, Release Gate 4 PASS, customer/admin E2E PASS, Provider Portal Phase 2A PASS, Provider Campaign P2-A/P2-B gate PASS (including the P2-D profile assertions), and Release Gate 3 security PASS.
- **Vercel:** deployment for exact P2-D HEAD `4d5e543` is **READY**.
- **Manual Preview smoke:** authenticated OWNER/ADMIN/MANAGER/STAFF smoke **PASS** on `269c462`, including pre-MFA write denial, CSRF, Trusted Origin, cross-tenant 404, missing/malformed/stale profile version handling, allowed profile updates, read-only roles, safe document submission, UI projection, and sensitive/admin field non-leakage. The only later production-code change was stricter document date-order validation; the final `4d5e543` change is release-gate test wiring. Both are covered by focused tests and CI.
- **Cleanup:** direct Preview SQL verification for prefix `p2d-smoke-20260923-1623` returned zero rows in users, providers, memberships, permissions, documents, audits, MFA credentials, and temporary document requirements.
- **Independent whole-branch review:** final Codex 5.6 Sol review on `4d5e543` found no actionable correctness regression and explicitly confirmed tenant-scoped permissions, MFA, Trusted Origin, CSRF, provider-owned field validation, and optimistic concurrency.
- **Next package:** P2-E — Booking operations and fulfillment (4%). Remaining Phase 2 work after P2-D is **7%**: P2-E 4% + P2-F 1% + P2-G 2%.

## Latest outgoing handoff — 2026-11-26 GitHub Copilot

### UI-REDESIGN-01 — Unified Arabic RTL visual redesign
- **Owner:** GitHub Copilot (directly assigned by the user).
- **Status:** BLOCKED — lint/build validation is pending.
- **Goal:** unify the web UI with the requested RTL dark-sidebar, soft-canvas, rose-accent visual system while preserving all current page behavior and data.
- **Files touched:** `src/app/globals.css`; `AI-HANDOFF.md`.
- **Implemented:** design tokens, consistent Arabic/system font fallbacks, dark RTL dashboard/provider sidebars, responsive navigation, rose primary actions and focus states, pastel metric accents, card/table/form/dialog styling, the requested global circular button glow, and shared electric-hover styling for existing card/panel classes. Glow-containing cards/panels no longer clip their shadows. Existing component structure, routes, APIs, forms, and data logic were not changed.
- **Validation:** not run; the `pnpm.cmd lint` tool request was denied. A production build was not requested after that denial.
- **Branch/commit:** unavailable; the current workspace does not expose a Git executable or visible Git metadata.
- **Risks/blockers:** Cairo/Tajawal are font-family preferences with local system fallbacks; no remote font download or new dependency was introduced.
- **Next exact action:** after command execution is explicitly authorized, run `pnpm.cmd lint` and the production build, record exact results, then release the CSS/handoff ownership.

## Latest outgoing handoff — 2026-11-26 GitHub Copilot

### UI-REDESIGN-01 — Color-aware glow follow-up
- **Owner:** GitHub Copilot (directly assigned by the user).
- **Status:** BLOCKED — targeted validation was denied.
- **Goal:** replace the global rose glow with per-element color-aware pulsing and hover effects.
- **Files touched:** `src/app/globals.css`; `AI-HANDOFF.md`.
- **Implemented:** replaced `circularPulseGlow` and pink `electric-card` styling with `smartPulseGlow`, `--glow-rgb`, six color utility classes, and `btn-glow`/`card-glow`; mapped existing CTA, card, metric, filter, and alert selectors to matching colors. Rose is retained for primary actions and alert cards only; neutral controls use slate. Existing `electric-glow` is reserved for alerts.
- **Validation:** manual CSS/source review only. `pnpm.cmd exec vitest run tests/admin/p5a-dashboard-contract.test.ts tests/admin/p5d-reports-ui-contract.test.ts` was denied; lint and build were not run.
- **Branch/commit:** unavailable; the current workspace does not expose a Git executable or visible Git metadata.
- **Risks/blockers:** CSS behavior is not covered by an executed test/build; request command authorization, then run targeted tests, lint, and build.
- **Next exact action:** run the denied targeted Vitest command after authorization, then run `pnpm.cmd lint` and `pnpm.cmd build` and record results.

## Latest outgoing handoff — 2026-11-26 GitHub Copilot

### UI-REDESIGN-01 — Glassmorphic service cards
- **Owner:** GitHub Copilot (directly assigned by the user).
- **Status:** BLOCKED — validation has not run.
- **Goal:** redesign the five public service cards and remaining card surfaces with color-matched glass styling while preserving routes and interactions.
- **Files touched:** `src/app/page.tsx`; `src/app/globals.css`; `tests/customer/p3f-trip-list-ui.test.ts`; `tests/admin/p5d-reports-ui-contract.test.ts`; `AI-HANDOFF.md`.
- **Implemented:** gave stay, transport, Umrah, Hajj, and package cards emerald, blue, purple, rose, and amber themes with inline SVG icons; retained all existing hrefs and CTA wording. Added glass gradients, backdrop blur, responsive card grid, capsule CTAs, and color-matched hover glow for the public service cards and shared card surfaces. Removed the conic spinning border and the obsolete mixed-color CTA ring; replaced obsolete test expectations with static-border/color-aware assertions.
- **Validation:** manual source review only. The test command was denied earlier in this session; no tests, lint, or build have been run.
- **Branch/commit:** unavailable; the current workspace does not expose a Git executable or visible Git metadata.
- **Risks/blockers:** edited UI contract tests still need execution; no visual browser review was possible because no browser page was shared.
- **Next exact action:** after test execution is authorized, run the focused Vitest files and record results, then run lint/build.

## Latest outgoing handoff — 2026-11-26 GitHub Copilot

### PROVIDER-SELF-SERVICE-01 — Provider onboarding and portal request
- **Owner:** GitHub Copilot (directly assigned by the user).
- **Status:** BLOCKED — implementation is complete for the approved scope; QA command was denied by the user and could not be completed.
- **Files touched:** `AI-HANDOFF.md`, `prisma/schema.prisma`, `prisma/migrations/20261126120000_add_provider_application_profile/migration.sql`, `src/modules/providers/schemas.ts`, `src/modules/providers/service.ts`, `src/modules/providers/workflow.ts`, `src/modules/providers/fixtures.ts`, `src/app/api/auth/register/route.ts`, `src/app/register/page.tsx`, `src/app/partner/page.tsx`, `src/app/admin/providers/page.tsx`, `src/components/admin/provider-management.tsx`, `src/app/globals.css`, `docs/00-PRD-MVP.md`, `docs/00-ERD.md`, `docs/00-SCOPE-GOVERNANCE.md`, `tests/provider-portal/self-registration.test.ts`, and `tests/security/provider-application-profile-migration.test.ts`.
- **Discovery:** Prisma already defines `UserRole` as `CUSTOMER`/`ADMIN`, plus provider organizations, pending/approved statuses, inactive memberships, decisions, audit records, and provider documents as metadata. Existing routes include `/admin/providers`, `/admin/dashboard` (`/admin`), `/provider`, provider inventory/availability/pricing APIs, and accommodation units. Public `/register` currently creates only customer accounts; admin currently creates provider applications. No private file/object-storage upload implementation was found.
- **Constraint:** `docs/00-ERD.md` currently excludes storing provider documents/photos; compliance requires verifying licenses before publication. Existing provider approval and room/pricing workflows should be reused; do not add a competing `PARTNER` database role.
- **Owner decisions:** pre-approval details are kept in a separate private application profile; file uploads are deferred until an approved private storage provider/policy exists. No photos or file contents will be accepted or persisted in this change.
- **Planned acceptance:** partner registration creates a CUSTOMER account plus PENDING provider organization, inactive OWNER membership, private profile, and audit record atomically; `/partner` reveals only the signed-in user's status and approved users use the existing `/provider` portal; admin review displays private profile details; no service is published before approval.
- **Validation:** targeted Vitest tests, Prisma validate/generate, lint, and build were not run. The user denied the `pnpm exec prisma validate; pnpm exec prisma generate` tool call; no substitute command was attempted. Git executable is unavailable, so branch, diff, and last commit are unknown.
- **Open risks:** license/photo upload and in-app file preview remain unimplemented pending approved private storage; administrators see a clear notice that requests have no attached files. Generated Prisma Client was not regenerated, and migration application remains unverified.
- **Next exact action:** after authorization, run Prisma validation and generation, then the focused self-registration/migration and existing provider visibility/approval tests; fix any resulting issues, run applicable lint/build gates, and record actual results here before marking DONE.
