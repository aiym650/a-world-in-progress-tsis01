# Security Assessment Summary — A World in Progress

**Course Context:** KBTU Software Engineering TSIS #01 — Task 6  
**Scope:** Local static checks, dependency composition analysis (Bun SCA), music URL validation hardening, and localhost dynamic checks against `http://localhost:4173/` (`127.0.0.1:4173`).

---

## 1. Static Application Security & Build Verification (SAST / Static Checks)

- **Type Checking (`npm run lint` → `tsc --noEmit`):** Passed with exit code `0` and zero TypeScript errors after the final edits (`src/components/sections/MusicPlaylistPlayer.tsx` and `src/App.tsx`).
- **Production Build (`npm run build` → `vite build`, `vite v8.4.1`):** Passed with exit code `0` (`dist/` built in `917ms`).
- **Compiled Output Inspection (`grep -rnE 'sourceMappingURL|GEMINI_API_KEY|AIza' dist/assets/*.js dist/assets/*.css dist/index.html`):** Returned no source map directives (`sourceMappingURL`) and no hardcoded API key patterns (`GEMINI_API_KEY`, `AIza`).
- **Static Tooling Scope:** `package.json` does not configure ESLint or a standalone static security scanner (e.g., Semgrep/CodeQL); static verification is based on `tsc --noEmit`, `vite build`, bundle string inspection, and manual code review.

---

## 2. Software Composition Analysis (SCA — Bun Audit)

Because the repository tracks dependencies via `bun.lock` (`28,871` bytes, `lockfileVersion: 2`) without a `package-lock.json`, `npm audit` exits with `ENOLOCK`. SCA was executed read-only using **Bun `1.4.4`** (`bun audit` and `bun audit --prod`) without modifying `package.json` or `bun.lock`:

- **`bun audit` (All Dependencies):** `No vulnerabilities found (checked 109 packages) [225.00ms]` — Exit code `0`.
- **`bun audit --prod` (Production Dependencies):** `No vulnerabilities found (checked 83 packages) [233.00ms]` — Exit code `0`.

---

## 3. Local Dynamic Application Security Testing (DAST — `localhost:4173`)

Tested non-destructively against the local `npm run preview` (`vite preview`) server on `http://localhost:4173/` and `http://127.0.0.1:4173/` using `curl` and headless Playwright Chromium:

### Observed HTTP Responses & Exposure Probes
- **Primary Document & Methods:** `GET http://localhost:4173/` (`200 OK`, `text/html`, `1437` bytes), `GET http://127.0.0.1:4173/` (`200 OK`), `HEAD /` (`200`), `OPTIONS /` (`204`), `POST /` (`404`).
- **Bundled & Public Static Assets:** `/assets/index-*.js` (`text/javascript`), `/assets/index-*.css` (`text/css`), and sampled images under `/assets/aistudio/*` and `/assets/media/*` all returned `200 OK` with expected MIME types.
- **Sensitive Files, Source Maps & Path Traversal Probes:** Probing `/assets/*.js.map`, `/assets/*.css.map`, `/.env`, `/.env.example`, `/package.json`, `/bun.lock`, `/tsconfig.json`, `/vite.config.ts`, `/metadata.json`, `/AGENTS.md`, `/README.md`, `/.git/HEAD`, `/src/App.tsx`, `/src/i18n/translations.ts`, `/src/assets/images/`, `/nonexistent-route-test`, `/assets/nonexistent.jpg`, and `/%2e%2e/package.json` returned `200 OK` (`text/html`, `1437` bytes — `dist/index.html` SPA fallback). No raw config, source, lockfile, or `.map` contents were exposed, and no `500` server errors occurred.

### Observed Low-Severity / Informational Findings
1. **Low — Missing HTTP Security Response Headers on Local `vite preview`:**
   - Responses from Vite's local preview server did not include `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, or `Strict-Transport-Security`.
   - Production response header hardening depends on the hosting/reverse-proxy configuration once deployed.
2. **Low — Unreferenced Legacy Images Copied into Production `dist/`:**
   - Because `vite.config.ts` (`copy-unbundled-src-assets`) copies `src/assets/` into `dist/src/assets/`, unused images under `src/assets/images/` are served at `/src/assets/images/<filename>` (`200 OK`, `image/jpeg`). These are non-sensitive image assets rather than secrets or configuration files.

---

## 4. Music Player URL Validation (`MusicPlaylistPlayer.tsx`)

- **Implementation (`src/components/sections/MusicPlaylistPlayer.tsx`):**
  - Added `validateHttpsUrl(rawUrl: unknown): string | null`, which trims string inputs, parses with `new URL(...)`, and accepts only URLs whose `parsed.protocol === 'https:'`.
  - Applied validation to both `previewUrl` and `trackViewUrl` returned by the Apple iTunes Lookup API (`https://itunes.apple.com/lookup`), as well as right before assigning `audio.src` or rendering external Apple Music `<a>` links.
- **Verified Runtime Behavior (Headless Chromium with In-Memory `page.route` Mock):**
  - `javascript:alert(...)`, `data:audio/...`, `data:text/html,...`, `http://...`, and empty `""` `previewUrl` entries gracefully disabled preview playback (`Play` button and range slider omitted; unavailable UI displayed) and never reached `<audio src>`.
  - Invalid `trackViewUrl` values (`javascript:`, `data:`, `http:`) rendered zero clickable `<a>` links and triggered zero script/dialog execution (`0` console/page errors).
  - Valid `https:` `trackViewUrl` preserved the Apple Music fallback link with `target="_blank" rel="noopener noreferrer"`, and valid `https:` `previewUrl` enabled playback controls cleanly.

---

## 5. Checks Not Performed

- **OWASP ZAP / Dedicated Passive or Active Scanner:** `zap.sh`, `zaproxy`, and `nikto` are not installed in the environment, and installing additional tools was excluded.
- **Production Deployment Headers & TLS / HSTS Verification:** External/remote hosting endpoints (including InfinityFree) were not scanned or tested.
- **Live External API / CDN Security Probing:** External domains (`itunes.apple.com`, `audio-ssl.itunes.apple.com`, `fonts.googleapis.com`) were not actively scanned; API error and malformed-URL scenarios were verified locally via Playwright route interception.
- **Multi-Tester / Cross-Browser / Physical Device Testing:** No second human tester, physical mobile device, Firefox, Safari/WebKit, or Edge verification was performed.
