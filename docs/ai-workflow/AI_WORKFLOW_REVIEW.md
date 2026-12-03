# AI Workflow & Agent Review — A World in Progress

**Course Context:** KBTU Software Engineering TSIS #01 — Task 7  
**Application:** *A World in Progress* (client-side multilingual React 19 + TypeScript 7 + Vite 8 + Tailwind CSS v4 portfolio)  
**Audit Scope:** Read-only inspection of the repository source files, configuration, `AGENTS.md`, `README.md`, and `docs/testing/*` evidence, paired with verified session interaction records.

---

## 1. Tools and Models Used

### Verified AI Platform & Model
- **Google AI Studio Build** (coding agent environment anchored to applet workspace `/app/applet`)
- **`models/gemini-4-hydrogen`**: Verified from execution metadata across retained Tasks 4–7 sessions (including documentation alignment, Task 4 cleanup, Task 5 responsive/accessibility fixes, Task 6 SCA/DAST/Playwright verification, `MT-12` bug fix, and this Task 7 review).
- **Pre-compaction / Initial Generation Model:** Exact model name(s) and timestamps used during initial project scaffolding and Tasks 1–3 planning/wireframing are **missing** from repository records (see Section 5).

### Local Verification & Engineering Tooling Used Alongside the AI Agent
- **TypeScript `7.0.2`** (`npm run lint` → `tsc --noEmit`)
- **Vite `8.4.1`** (`npm run build`, `npm run preview`)
- **Bun `1.4.4`** (`bun audit` and `bun audit --prod` read-only Software Composition Analysis against `bun.lock`)
- **Playwright Chromium** (preinstalled headless `@playwright/cli` runtime for `MT-01`–`MT-13` browser verification and runtime URL validation)
- **`curl`** (local HTTP response/header/exposure checks on `http://localhost:4173/`)

---

## 2. Documented AI Interactions

No standalone prompt/conversation log existed in `docs/` prior to this document, and `.git` history is absent; however, **7 distinct categories of AI interactions** are directly evidenced across retained Task 4–7 session records and repository artifacts (exceeding the minimum 6-category coverage across planning, implementation, testing, debugging, refactoring, and review):

| # | Phase | Task / Interaction | Verifiable Inputs & Outputs | Evidence Status |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Planning & Documentation Alignment** | Repository documentation alignment (`README.md` and `AGENTS.md`) | Synced stack specs (React 19, TypeScript 7, Vite 8, Tailwind v4, Motion, Lucide), verified scripts, scope boundaries, coding conventions, and known limitations in `README.md` and `AGENTS.md`. | **Partially documented** (repo outputs verified; earlier Task 1–3 planning prompts compacted) |
| **2** | **Refactoring / Cleanup** | Task 4 dead-code, placeholder, and unused-dependency removal | Removed template placeholders (`"Draft Edition"`, copyright placeholder, `"Personal Portfolio"` hero kicker), dead `directory-heading` lookups across 5 sections, unused `EditorialImage.tsx`/`PolaroidCard.tsx`, dead translation types, and 7 unused npm packages. | **Partially documented** (outcomes recorded in `AGENTS.md` and current source; verbatim Task 4 prompt lost to compaction) |
| **3** | **Implementation (Multilingual & Accessibility)** | Task 5 responsive & WCAG improvements | Localized document title/description/`og:title`/`og:description` in `src/i18n/LanguageContext.tsx`; added `tabIndex={-1}` to `<main id="main-content">` (`src/components/layout/Layout.tsx`); added `Tab`/`Shift+Tab` focus trap & trigger focus return in `src/components/sections/MyLittleWorldSection.tsx`; added `Escape` focus return in `src/components/layout/Header.tsx`; set `44px` mobile touch targets in `src/components/layout/LanguageSwitcher.tsx`; added CTA wrapping and 2-line music title clamping (`line-clamp-2`). | **Partially documented** (source changes & `MT-06`/`MT-09`/`MT-10` verification intact; full Task 5 prompt truncated in summary) |
| **4** | **Implementation (Security Hardening)** | Music player HTTPS URL validation (`src/components/sections/MusicPlaylistPlayer.tsx`) | Implemented `validateHttpsUrl` (`new URL(...)` rejecting `javascript:`, `data:`, `http:`, empty strings; enforcing `parsed.protocol === 'https:'`) for iTunes Lookup `previewUrl` and `trackViewUrl`, including active-track cleanup (`lines 75–86, 146–157, 187–203, 208, 321–322`). | **Documented** (Task 6 prompt summary + verified source + Playwright runtime verification in `docs/testing/SECURITY_ASSESSMENT.md`) |
| **5** | **Testing & Compliance Audits** | Read-only Task 5/Task 6 audits, Bun SCA, localhost DAST, and Playwright `MT-01`–`MT-13` | Executed read-only audits (`bun audit`, `bun audit --prod`, `curl` exposure probes on `localhost:4173`), and 13 headless Playwright Chromium tests preserved in `docs/testing/TEST_RESULTS.md`, `docs/testing/SECURITY_ASSESSMENT.md`, and 18 PNGs in `docs/testing/evidence/`. | **Documented** (saved in `docs/testing/*`) |
| **6** | **Debugging** | `MT-12` `prefers-reduced-motion` JS scroll defect & `MT-08` media seek diagnosis | Diagnosed and fixed `scrollToSection` in `src/App.tsx` (`lines 97–109`) to pass `behavior: 'auto'` when `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is true, then retested both reduced and normal motion in Playwright. Separately diagnosed Chromium requiring `Accept-Ranges: bytes` for `<audio>` seekability in `MT-08`. | **Documented** (Task 6 fix prompt, `src/App.tsx` diff, and `MT-12` retest record in `docs/testing/TEST_RESULTS.md`) |
| **7** | **Review** | Read-only AI workflow evidence audit & Task 7 Agent Review | Audited repository structure, source files, configurations, and testing artifacts to compile this review without altering application code. | **Documented** (this report) |

---

## 3. Agent Review Findings (Verified Against Source Code)

### Code Quality & Maintainability
1. **Residual `whitespace-nowrap` on `AboutSection` Next-Chapter CTA (`src/components/sections/AboutSection.tsx:101`):**
   - While `EducationSection.tsx` (`line 288`), `MyLittleWorldSection.tsx`, `AchievementsSection.tsx`, and `FutureGoalsSection.tsx` allow `nextChapterCta` labels to wrap (`max-w-full text-left leading-snug` without `whitespace-nowrap`), `AboutSection.tsx:101` still applies `whitespace-nowrap shrink-0` to its `nextChapterCta` button.
   - Current labels (`"Continue to Education"`, `"Білім бөліміне өту"`, `"Перейти к образованию"`, `src/i18n/translations.ts:93,510,927`) fit within a `320px` viewport without horizontal overflow, so no functional failure occurs today, but longer future translations could clip or overflow.
2. **Legacy Unused Images Copied Into Production `dist/` (`vite.config.ts:15–29`, `src/assets/images/`):**
   - `src/assets/images/` contains `21` image files that are not referenced anywhere in `src/`, whereas active images live in `public/assets/aistudio/` and `public/assets/media/`.
   - Because `vite.config.ts` (`copy-unbundled-src-assets`) recursively copies `src/assets/` into `dist/src/assets/` on `vite build`, unused image files are shipped in every production build. Additionally, `vite.config.ts:22–23,33` uses `__dirname`, which triggers Vite 8's native config loader `__dirname` deprecation warning during `npm run build`.
3. **Unused Starter Configuration Artifacts (`metadata.json`, `.env.example`, `tsconfig.json`):**
   - `.env.example` (`lines 1–9`) defines `GEMINI_API_KEY` and `APP_URL`, and `metadata.json` (`lines 5–7`) declares `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`, even though the application makes zero Gemini API calls and has no server backend.
   - `tsconfig.json` (`lines 19–23`) declares `"@/*": ["./*"]`, which is unused by source modules (all imports use relative paths).
4. **Bundle Size & Missing Automated Regression Tooling (`package.json`):**
   - `vite build` bundles JS into a single ~`722 kB` chunk (`> 500 kB` Vite chunk-size warning), largely due to `motion/react` and inline `src/i18n/translations.ts`.
   - `package.json` runs only `tsc --noEmit` for `npm run lint` and has no ESLint ruleset, unit/component tests, or committed Playwright test script; `bun.lock` is present without `package-lock.json` (causing `npm audit` to exit `ENOLOCK`).

### Security
1. **Verified Protections (`src/components/sections/MusicPlaylistPlayer.tsx`, `src/components/sections/ContactSection.tsx`):**
   - `MusicPlaylistPlayer.tsx:75–86` strictly validates `previewUrl` and `trackViewUrl` via `new URL(...)` (`parsed.protocol === 'https:'`) and cleans up active playback if a track URL becomes invalid (`lines 187–203`). External web links across `ContactSection.tsx:71–72` and `MusicPlaylistPlayer.tsx:485–486,508–509` include `target="_blank" rel="noopener noreferrer"`.
   - No source maps, `.env` secrets, or `GEMINI_API_KEY` strings exist in `dist/`.
   - `bun audit` (`109` packages) and `bun audit --prod` (`83` packages) both reported `0` known vulnerabilities (noting that this relies on Bun's advisory service on a lockfile where `npm audit` is unusable).
2. **Remaining Hosting-Level Security Header Gap (`docs/testing/SECURITY_ASSESSMENT.md`):**
   - Local `vite preview` does not emit `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, or `Strict-Transport-Security`. These must be configured at the production static hosting layer (e.g., InfinityFree `.htaccess` / server headers, where supported) and re-verified after deployment.

### Accessibility
1. **Verified Accessibility Baseline:**
   - Focusable `<main id="main-content" tabIndex={-1}>` skip target (`Layout.tsx`), `:focus-visible` styling (`src/index.css`), modal focus trapping and trigger focus return (`MyLittleWorldSection.tsx`), `Escape` drawer dismissal returning focus (`Header.tsx:24–29`), `44px` mobile touch targets (`LanguageSwitcher.tsx:28–29`), and JS+CSS `prefers-reduced-motion` compliance (`src/App.tsx:97–109`, `MotionConfig reducedMotion="user"`).
2. **Minor Accessibility Findings Identified:**
   - **Duplicate `aria-label` on Mobile Drawer `<nav>` (`src/components/layout/Header.tsx:161`):** The mobile drawer `<nav>` reuses `t.meta.footerNavLabel` instead of a dedicated mobile navigation landmark label, duplicating `Footer.tsx:44`'s `<nav aria-label={t.meta.footerNavLabel}>`.
   - **Compact Footer Nav Touch Padding (`src/components/layout/Footer.tsx:57`):** Footer section links use `py-0.5` without an enlarged vertical hit target (`min-h`), making stacked two-column links tighter on touch viewports than the `>= 44px` header/CTA controls.

---

## 4. Recommendation Tracking

### Accepted and Implemented (>= 3)
1. **Strict HTTPS Validation for External Music URLs (`src/components/sections/MusicPlaylistPlayer.tsx`):**
   - *Recommendation:* Reject `javascript:`, `data:`, `http:`, and malformed URLs on `previewUrl` and `trackViewUrl` from iTunes Lookup while preserving graceful fallback UI.
   - *Outcome:* Implemented via `validateHttpsUrl` and verified in Chromium with mocked malformed payloads (`docs/testing/SECURITY_ASSESSMENT.md` §4).
2. **Reduced-Motion Compliance in Programmatic Scrolling (`src/App.tsx:97–109`):**
   - *Recommendation:* Detect `prefers-reduced-motion: reduce` inside `scrollToSection` and use `'auto'` instead of `'smooth'`.
   - *Outcome:* Implemented for both `window.scrollTo` and `element.scrollIntoView`; retested (`MT-12` updated to **PASS** in `docs/testing/TEST_RESULTS.md`).
3. **Multilingual Metadata & Responsive/Keyboard Accessibility Fixes (Task 5):**
   - *Recommendation:* Localize `<title>`/`meta` tags, trap focus in modals, restore focus on `Escape` in the mobile drawer, make `<main>` programmatically focusable, enlarge mobile switcher targets to `44px`, and wrap long CTA/track labels.
   - *Outcome:* Implemented across `LanguageContext.tsx`, `Layout.tsx`, `Header.tsx`, `LanguageSwitcher.tsx`, `MyLittleWorldSection.tsx`, `MusicPlaylistPlayer.tsx`, `EducationSection.tsx`, `AchievementsSection.tsx`, and `FutureGoalsSection.tsx`, and verified via `MT-03`, `MT-04`, `MT-06`, `MT-09`, and `MT-10`.
4. **Dead Code & Unused Package Cleanup (Task 4):**
   - *Recommendation:* Remove obsolete starter components, unused npm packages, and dead template strings.
   - *Outcome:* Removed `EditorialImage.tsx`, `PolaroidCard.tsx`, 5 unused `directory-heading` lookups, draft placeholders, and 7 unused dependencies.

### Corrected or Refined (>= 1)
1. **Dependency Cleanup Scope Refinement (Task 4):**
   - *Initial Finding:* Static package review flagged unused devDependencies for removal.
   - *Refinement:* Kept `@types/node` and `tailwindcss` after verifying `vite.config.ts` imports Node's `fs`/`path` (required for `tsc --noEmit` in `npm run lint`), removing only the 7 genuinely unused packages.
2. **Responsive `LanguageSwitcher` Target Sizing (Task 5, `src/components/layout/LanguageSwitcher.tsx:28–29`):**
   - *Initial Issue:* Global enlargement of buttons risked bloating the 64px desktop header bar.
   - *Refinement:* Applied responsive sizing (`min-h-[44px] xl:min-h-[36px]`) so touch viewports meet `>= 44px` accessibility targets without distorting desktop navigation.

### Rejected or Deferred (>= 1)
1. **Deleting `src/assets/images/`, Modifying `.env.example`, or Changing Architecture (`vite.config.ts`, `AGENTS.md` §1 & §7):**
   - *Rationale:* Deferred/rejected under explicit project boundaries ("Do not delete assets or unrelated code" and static client-side SPA scope). Removing `src/assets/images/` requires explicit owner confirmation first, and adding a backend/CMS/AI feature is explicitly out of scope.
2. **Installing OWASP ZAP, ESLint, or New Test Runners During Task 6:**
   - *Rationale:* Rejected under the explicit constraint *"Do not install packages"* in Task 6; verification relied strictly on existing `tsc --noEmit`, `vite build`, Bun `1.4.4`, `curl`, and the preinstalled Playwright Chromium runtime.

---

## 5. Missing Evidence and What Still Needs to Be Collected

1. **Early AI Prompts, Transcripts, and Model Metadata (Tasks 1–3 & Pre-Compaction History):**
   - Full verbatim prompts and assistant responses from initial generation, sitemap/wireframe/UML creation, and earlier Task 4/5 turns were truncated by conversation compaction and are not stored in the workspace (`.aistudio/artifacts/brain/6d7d968b-5527-44d1-885b-a500a69a8c8f/` contains no saved prompt logs or plans).
   - **Action needed:** Export or archive raw chat transcripts / key prompts from Tasks 1–3 (and original model identifiers if different from `models/gemini-4-hydrogen`) for course submission.
2. **Version Control History (`.git`) & Editable Diagram Sources:**
   - No `.git` repository exists in the workspace, and no editable UML source files (`.puml`, `.mmd`, `.drawio`, `.excalidraw`) are stored inside the repo (`AGENTS.md` §7).
   - **Action needed:** Initialize/link the Git repository history (or attach exported commit logs) and include editable UML/wireframe source files alongside submission deliverables if required.
3. **Production Deployment Verification (`MT-14`) & Hosting Security Headers:**
   - `MT-14` remains **NOT TESTED** because deployment to InfinityFree has not yet been performed, and `vite preview` lacks production HTTP security headers.
   - **Action needed:** Deploy `dist/` to the live host, verify HTTP response headers (`CSP` / `X-Content-Type-Options` / `Referrer-Policy` / HTTPS behavior), and execute `MT-14` against the live URL.
4. **Dedicated Security Scanner & Multi-Browser / Physical Device Coverage:**
   - No OWASP ZAP passive/active scan was run (tool unavailable), and testing covered headless Chromium only (no Firefox, Safari/WebKit, Edge, physical mobile phones, or second human tester).
   - **Action needed:** Run a non-destructive passive header/scan check once deployed and perform manual spot checks on physical iOS/Android browsers.
5. **Media & Font Licensing Manifest (`README.md` §Licenses and Attribution):**
   - A root `LICENSE` file and formal attribution/permission records for owner photos, promotional posters (`public/assets/media/`), hobby photos, and Google Fonts are not yet present in the repo.
   - **Action needed:** Add clear attribution/licensing notes (and confirm whether `src/assets/images/` should be removed prior to final grading).

---

## 6. Task 7 Requirement Status Summary

| Task 7 Requirement | Status | Basis |
| :--- | :--- | :--- |
| **1. AI workflow evidence** | **PARTIALLY DONE** | AI tools/model (`Google AI Studio Build`, `models/gemini-4-hydrogen`) and **7** meaningful AI interaction categories across planning, refactoring, implementation, security, testing, debugging, and review are verified from retained records and repo artifacts; however, **verbatim pre-compaction prompts/model IDs (Tasks 1–3) and `.git` commit history are missing**. |
| **2. Agent review** | **DONE** | Requirements, code quality, security, accessibility, and maintainability were audited directly against actual source files (`AboutSection.tsx`, `Header.tsx`, `Footer.tsx`, `MusicPlaylistPlayer.tsx`, `vite.config.ts`, `package.json`, `tsconfig.json`, `metadata.json`, `.env.example`, `src/App.tsx`). |
| **3. Recommendation tracking** | **DONE** | Documented **4** accepted/implemented recommendations, **2** corrected/refined recommendations, and **2** rejected/deferred recommendations, each verified against actual code changes, test evidence, and explicit scope constraints. |
| **4. Final report** | **DONE** | Created `docs/ai-workflow/AI_WORKFLOW_REVIEW.md` without modifying application source code, configs, assets, or existing documentation. |
