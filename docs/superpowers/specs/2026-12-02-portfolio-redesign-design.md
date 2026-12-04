# Portfolio Redesign — Design

Date: 2026-12-02
Repo: `cyber-haven-portfolio` (Vite + React 18 + TypeScript + Tailwind + shadcn + framer-motion)

## Intent and why

Raj Savaliya is an aspiring penetration tester. The portfolio exists to get him hired. The reader is a **hiring person** (recruiter, security team lead) who decides in seconds whether to keep reading.

Today the site uses the generic "AI portfolio" look: dark grid, blurred neon orbs, gradient text, fade-up on everything. It lists only 2 projects, while GitHub holds 10+ stronger security projects. Several links are dead.

The redesign must make the site memorable (new visual identity, new scroll effects, new hover effects, one signature 3D element) **without** slowing the hiring person down.

## Goals

1. A distinct visual identity that does not read as a template.
2. One signature interactive 3D hero (chosen approach B).
3. New scroll effects and hover effects across all sections.
4. Show all public security projects from github.com/rajsavaliya2301, each linking to its repo.
5. Hiring path stays fast: name, role and "View Projects / Resume / Contact" visible above the fold on load; projects reachable in one click.
6. Fix dead links (project GitHub buttons, footer GitHub link, resume button).

## Non-goals

- No backend, CMS, blog, or contact form (mailto + LinkedIn stay).
- No light theme / theme toggle.
- No pruning of the unused shadcn `src/components/ui/*` files.
- No change to hosting or deploy setup.
- Content of About, Skills, Experience, Certifications stays the same (copy edits only where layout needs shorter text).

## Anti-goals (failure even if it "works")

- The hiring person cannot find projects or contact info within ~5 seconds.
- Effects cause jank, scroll hijacking that fights the user, or a blank hero while 3D loads.
- Text that is unreadable mid-animation for long (decrypt effects must finish in under ~0.8s).
- Mobile users get a broken or heavy experience.
- Motion that ignores `prefers-reduced-motion`.

## Constraints

- Keep the existing stack. Allowed new dependencies: `lenis`, `gsap` (ScrollTrigger), `three`, `@react-three/fiber` (v8, React 18 compatible). Nothing else without reason.
- 3D code is a separate lazy chunk (`React.lazy` + `Suspense`), loaded after first paint. Initial JS (without the 3D chunk) should not grow much beyond today's bundle plus `lenis` + `gsap`.
- Fallback with no 3D: screens under 768px wide, no WebGL support, or `prefers-reduced-motion: reduce`. Fallback is a static styled background (CSS/SVG), never an empty box.
- `prefers-reduced-motion: reduce` turns off Lenis, pinning, decrypt text, magnetic and tilt effects. Content shows in final state.
- Keyboard and screen-reader access stay intact: real `<a>` links, visible focus states, decrypt effects use `aria-label` with the real text.
- `npm run build`, `npm run lint`, `npm test` pass.

## Approaches considered

| Approach | What | Trade-off |
|---|---|---|
| A. Motion-only | Lenis + GSAP scroll effects, decrypt text, pinned horizontal projects, magnetic buttons, cursor spotlight | Fast and light, but not unique enough |
| **B. A + 3D hero (picked)** | Everything in A, plus an interactive WebGL hero, lazy-loaded with fallback | Memorable signature; extra chunk and care for mobile |
| C. Fake OS / terminal site | Whole site is an interactive desktop/terminal | Very unique, but a recruiter must learn a UI before finding projects. Works against the goal |

Raj picked **B**.

## Design decisions

### Visual identity (builder's call within these rules)
- Drop the purple/blue blurred orbs and heavy glow everywhere. Near-black background, **one** primary signal accent (green/cyan family, matching existing `theme-color #00FF41` spirit) and **one** sparing secondary accent (amber) for highlights and warnings.
- Monospace for labels, metadata, section numbers (`01 // About`); a strong sans display font for headings. Self-hosted or Google Fonts, `font-display: swap`.
- Thin 1px rules and corner brackets as the framing motif (like a HUD / scan readout) instead of glowing rounded cards.

### 3D hero
- A live **network graph**: nodes as points, edges as lines, small "packets" travelling along edges. Some nodes flagged (amber) as "threats".
- Mouse moves the camera slightly (parallax). Scrolling out of the hero pulls the camera back and fades the scene.
- Name, role, and three CTAs sit on top in HTML (not inside the canvas), visible immediately; the canvas fades in when ready.
- Pause the render loop when the hero is off screen or the tab is hidden.

### Scroll effects
- Lenis smooth scroll site-wide, synced with GSAP ScrollTrigger. Anchor links (`#projects` etc.) scroll via Lenis.
- Section headings "decrypt": random glyphs resolve into the real text when the heading enters view (once).
- **Featured projects**: on desktop (≥1024px) the section pins and the 4 featured cards scroll horizontally; on smaller screens they stack vertically with no pinning.
- Thin scan-line progress bar in the navbar showing page scroll progress; active nav link follows the current section.
- Subtle staggered reveals elsewhere (replace the current identical fade-ups, don't add more).

### Hover effects
- Cursor spotlight on cards: a radial highlight follows the pointer (CSS variables `--x`/`--y`, no re-render per move).
- Magnetic CTA buttons (pull toward cursor within a small radius).
- Project cards: slight 3D tilt plus corner brackets that expand on hover; on hover/focus the card shows the tech stack.
- Links: underline drawn as a scan line. All hover effects disabled on touch devices and reduced motion; focus states get an equivalent visible style.

### Page structure (order kept)
Navbar → Hero (3D) → About → Skills → Projects (featured pinned + compact grid) → Experience → Certifications → Contact → Footer.

### Projects content
Move project data to `src/data/projects.ts`, one array. Each entry: title, subtitle, short description (1–2 lines), 3–4 highlights, tags, `repoUrl` (optional), `featured` flag.

**Featured (large cards)**, from the repo READMEs:
1. **DarkTrace**: dark web surveillance and threat intelligence tool. Python, FastAPI, React, Docker. Built for KANADSHIELD26 (Cyber Crime Branch, Ahmedabad City Police).
2. **SentinelHive** (repo `Honeypot`): SOC-ready honeypot simulating SSH/HTTP/FTP/Telnet, MITRE ATT&CK mapping, AI classification, real-time SOC dashboard.
3. **Sentinel**: personal firewall for Windows with real-time packet capture, YAML rules, CLI and GUI. 69 passing tests.
4. **Security Vulnerability Management Portal**: vulnerability tracking with audit logging, integrity checksums, CLI and web interfaces.

**Compact grid**: D-OSINT, DARKTRACKER, NetWatch, PENTEST-Toolkit, Common Vulnerability Scanner, Robust Encryption Application (AES-256), File Integrity Checker, HackSpeak (existing text; no repo link).

**Excluded**: Caesar cipher (too basic for the audience), and the non-security repos (Flutter apps, DApp, MERN/college projects).

Repo URLs: `https://github.com/rajsavaliya2301/<repo-name>`. Exact repo names (all verified public on 2026-12-02):

| Display name | Repo name |
|---|---|
| DarkTrace | `DarkTrace` |
| SentinelHive | `Honeypot` |
| Sentinel | `Sentinal---Personal-Firewall-for-Windows` |
| Security Vulnerability Management Portal | `Security-Vulnerability-Management-Portal` |
| D-OSINT | `D-OSINT` |
| DARKTRACKER | `DARKTRACKER` |
| NetWatch | `NetWatch` |
| PENTEST-Toolkit | `PENTEST-Toolkit` |
| Common Vulnerability Scanner | `Common-Vulnerability-scanner` |
| Robust Encryption Application | `ROBUST-ENCRYPTION-APPLICATION` |
| File Integrity Checker | `File_Intigrity_check` |

This list is the source of truth (snapshot of GitHub on 2026-12-02); the builder does not re-derive it from GitHub. *(Designer's call.)*

### Link fixes
- Project GitHub buttons become real `<a>` links to the repo; the "external" button is removed unless a live URL exists (none do today).
- Footer GitHub link: `https://github.com/rajsavaliya2301`.
- Resume button: driven by one constant `RESUME_URL` in `src/data/profile.ts` (`"/resume.pdf"` or `null`). `null` hides the button everywhere; the hero then shows 2 CTAs and its layout must look intended with 2 or 3. Raj adds the file to `public/` and sets the constant. *(Designer's call: a manual flag is simpler and more obvious than a build-time file check.)*

### Tests
- Vitest check over `projects.ts`: every `repoUrl` matches `https://github.com/rajsavaliya2301/...`, featured count is 4, no duplicate titles.
- Unit test for the decrypt-text helper: it ends on the exact target string.

## Left to the builder

- Exact colors, fonts, spacing, easing curves, durations (within the rules above).
- Graph generation details (node count, layout), as long as it holds ~60fps on a mid-range laptop.
- Short descriptions for DARKTRACKER and NetWatch (no README); write from repo name/description, keep it modest.
- Whether to use `@react-three/fiber` or plain `three` in the hero chunk.
- Component file split.

## Open items for Raj

- Supply `public/resume.pdf`. Builder sets `RESUME_URL = "/resume.pdf"`; if the file is still missing at build end, set it to `null`.
- Honeypot README credential is a simulated honeypot backdoor (decoy), so SentinelHive stays featured and linked. Raj to remove the leftover mention on README line 3.

Status: approved by Raj on 2026-12-02.
