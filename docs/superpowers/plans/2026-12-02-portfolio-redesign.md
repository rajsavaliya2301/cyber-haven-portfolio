# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign Raj Savaliya's security portfolio with a new visual identity, a lazy-loaded interactive 3D network-graph hero, Lenis/GSAP scroll effects, new hover effects, and all public security projects, so a hiring person gets a memorable site that is still fast.

**Architecture:** Keep the single-page Vite/React app and its section order. Content moves to `src/data/*`. Motion is centralized: one Lenis + ScrollTrigger provider, small reusable primitives (`DecryptText`, `Magnetic`, `useSpotlight`), and one lazy `HeroScene` chunk behind a capability check.

**Tech Stack:** Vite 5, React 18, TypeScript, Tailwind 3, framer-motion (kept for small UI transitions), `lenis`, `gsap` (ScrollTrigger), `three`, `@react-three/fiber@^8`, Vitest + Testing Library (jsdom).

**Spec:** `docs/superpowers/specs/2026-12-02-portfolio-redesign-design.md`

## Global Constraints

- New dependencies allowed: `lenis`, `gsap`, `three`, `@react-three/fiber` (v8, React 18). Nothing else.
- 3D code lives only in a `React.lazy` chunk loaded after first paint.
- No 3D when width < 768px, no WebGL, or `prefers-reduced-motion: reduce`. Fallback is a styled static background, never empty.
- `prefers-reduced-motion: reduce` disables Lenis, pinning, decrypt, magnetic, tilt; content shows in its final state.
- Decrypt effects finish in under 0.8s and expose the real text via `aria-label`.
- Hover effects off on touch (`(hover: none)`) and reduced motion; every hover state has a matching `:focus-visible` state.
- Hiring path: name, role, CTAs visible above the fold on load; "View Projects" CTA in hero.
- Visual rules: near-black background, one green/cyan primary accent, one sparing amber accent; no purple orbs, no glow-blur everywhere; mono for labels and section numbers (`01 // About`); 1px rules and corner brackets as framing motif.
- `npm run build`, `npm run lint`, `npm test` pass at the end of every task.
- GitHub user for all links: `rajsavaliya2301`.

## Review Focus

1. **Nav click into or past the pinned Projects section** while Lenis is active: lands on the section top, not offset by pin spacing. Covered by manual check in Task 8.
2. **Resize across 1024px** (desktop to tablet): the pin is created/destroyed via `gsap.matchMedia`; no leftover pin spacer or broken layout. Manual check in Task 8.
3. **WebGL unavailable or context lost**: hero shows the fallback, not a blank box. Test in Task 4 (`canUse3D` false when `getContext` returns null).
4. **Keyboard Tab through pinned featured cards**: focused card is scrolled into view. Test in Task 6 (focus handler calls `scrollIntoView`), manual check in Task 8.
5. **Reduced motion**: `DecryptText` renders the final text immediately. Test in Task 2.

---

## File Structure

| File | Responsibility |
|---|---|
| `src/data/profile.ts` | Name, role, email, LinkedIn, GitHub, location, `RESUME_URL` |
| `src/data/projects.ts` | `Project` type + `projects` array (spec list) |
| `src/lib/motion.ts` | `prefersReducedMotion()`, `canHover()`, `scrambleFrame()` |
| `src/lib/webgl.ts` | `canUse3D()` |
| `src/components/motion/SmoothScroll.tsx` | Lenis + ScrollTrigger provider, anchor-link handling |
| `src/components/motion/DecryptText.tsx` | Heading text decrypt-on-view |
| `src/components/motion/Magnetic.tsx` | Magnetic wrapper for CTAs |
| `src/hooks/useSpotlight.ts` | Pointer-following CSS vars on a card |
| `src/components/SectionHeading.tsx` | `01 // About` label + DecryptText title |
| `src/components/hero/HeroScene.tsx` | 3D network graph (lazy chunk) |
| `src/components/hero/HeroFallback.tsx` | Static background |
| `src/components/projects/ProjectCard.tsx` | Featured + compact card variants |
| Existing `src/components/*Section.tsx`, `Navbar.tsx`, `Footer.tsx`, `src/index.css`, `tailwind.config.ts`, `index.html` | Restyled |

---

### Task 1: Content data

**Files:**
- Create: `src/data/profile.ts`, `src/data/projects.ts`
- Test: `src/data/projects.test.ts`
- Delete: `src/test/example.test.ts`

**Interfaces:**
- Produces:
  - `profile: { name: string; role: string; tagline: string; email: string; linkedin: string; github: string; location: string }`
  - `RESUME_URL: string | null`
  - `type Project = { title: string; subtitle: string; description: string; highlights: string[]; tags: string[]; repoUrl?: string; featured: boolean }`
  - `projects: Project[]`, `featuredProjects`, `otherProjects` (filtered arrays)

- [ ] **Step 1: Write the failing test** `src/data/projects.test.ts`

```ts
import { projects, featuredProjects, otherProjects } from "./projects";
it("has exactly 4 featured, in spec order", () => {
  expect(featuredProjects.map(p => p.title)).toEqual(
    ["DarkTrace", "SentinelHive", "Sentinel", "Security Vulnerability Management Portal"]);
});
it("repo urls point at rajsavaliya2301", () => {
  for (const p of projects) if (p.repoUrl)
    expect(p.repoUrl).toMatch(/^https:\/\/github\.com\/rajsavaliya2301\/[A-Za-z0-9_.-]+$/);
});
it("has no duplicate titles and 12 projects total", () => {
  expect(new Set(projects.map(p => p.title)).size).toBe(projects.length);
  expect(projects.length).toBe(12);
  expect(otherProjects.length).toBe(8);
});
it("only HackSpeak has no repo", () => {
  expect(projects.filter(p => !p.repoUrl).map(p => p.title)).toEqual(["HackSpeak"]);
});
```

- [ ] **Step 2: Run** `npx vitest run src/data` — Expected: FAIL (module not found).
- [ ] **Step 3: Implement data files.** Repo names exactly as the spec table. Copy facts from spec "Projects content"; HackSpeak copy from the current `ProjectsSection.tsx`. DARKTRACKER/NetWatch get modest one-liners (NetWatch: "A packet tracking app for networking"). `profile` values from current `HeroSection`/`ContactSection` (email `raj23savaliya@gmail.com`, LinkedIn `https://www.linkedin.com/in/raj-savaliya-a2468628b`, github `https://github.com/rajsavaliya2301`, location `Jamnagar, Gujarat, India`). `RESUME_URL = "/resume.pdf"` if `public/resume.pdf` exists, else `null`.
- [ ] **Step 4: Run** `npx vitest run src/data` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: move portfolio content into data files`

### Task 2: Motion foundation

**Files:**
- Modify: `package.json` (add deps)
- Create: `src/lib/motion.ts`, `src/components/motion/SmoothScroll.tsx`, `src/components/motion/DecryptText.tsx`, `src/components/motion/Magnetic.tsx`, `src/hooks/useSpotlight.ts`
- Modify: `src/pages/Index.tsx` (wrap in `SmoothScroll`)
- Test: `src/lib/motion.test.ts`, `src/components/motion/DecryptText.test.tsx`

**Interfaces:**
- Produces:
  - `prefersReducedMotion(): boolean`, `canHover(): boolean` (matchMedia, SSR-safe false)
  - `scrambleFrame(target: string, progress: number, rand?: () => number): string` — chars at index `< floor(progress*len)` are final; others random from `"!<>-_\\/[]{}=+*^?#ABCDEF0123456789"`; spaces always kept; `progress >= 1` returns `target`.
  - `<SmoothScroll>{children}</SmoothScroll>`; exports `scrollToHash(hash: string): void` (uses Lenis if active, else `element.scrollIntoView`).
  - `<DecryptText text as? className? />` — renders `as` (default `span`) with `aria-label={text}`, inner animated span `aria-hidden`; runs once on `IntersectionObserver` enter, 600ms via rAF.
  - `<Magnetic strength?={0.3}>{child}</Magnetic>`
  - `useSpotlight<T extends HTMLElement>(): React.RefObject<T>` — sets `--x`/`--y` (px) on `pointermove`, no React state.

- [ ] **Step 1: Write failing tests**

```ts
// motion.test.ts
it("scrambleFrame ends on exact target", () => expect(scrambleFrame("Projects", 1)).toBe("Projects"));
it("scrambleFrame keeps resolved prefix and spaces", () => {
  const f = scrambleFrame("About me", 0.5, () => 0);
  expect(f.slice(0, 4)).toBe("Abou"); expect(f[5]).toBe(" "); expect(f).toHaveLength(8);
});
// DecryptText.test.tsx — mock matchMedia reduce=true
it("renders final text immediately under reduced motion", () => {
  render(<DecryptText text="Projects" as="h2" />);
  expect(screen.getByRole("heading", { name: "Projects" })).toHaveTextContent("Projects");
});
it("useSpotlight sets --x/--y on pointermove", () => { /* render a div with the ref, fire pointerMove clientX 10, assert style --x === "10px" (getBoundingClientRect mocked to 0,0) */ });
```

- [ ] **Step 2: Run** `npx vitest run src/lib src/components/motion` — Expected: FAIL.
- [ ] **Step 3: Install** `npm i lenis gsap three @react-three/fiber@^8 && npm i -D @types/three`
- [ ] **Step 4: Implement.** `SmoothScroll`: create Lenis unless reduced motion; `lenis.on("scroll", ScrollTrigger.update)`; drive with `gsap.ticker`; intercept clicks on `a[href^="#"]` and call `scrollToHash`; destroy on unmount. Add jsdom `matchMedia` and `IntersectionObserver` stubs to `src/test/setup.ts`.
- [ ] **Step 5: Run** `npm test && npm run build` — Expected: PASS.
- [ ] **Step 6: Commit** `feat: add smooth scroll and motion primitives`

### Task 3: Visual identity

**Files:**
- Modify: `src/index.css`, `tailwind.config.ts`, `index.html`
- Create: `src/components/SectionHeading.tsx`

**Interfaces:**
- Consumes: `DecryptText`
- Produces: `<SectionHeading index="01" label="About" title="About Me" subtitle? />`; CSS utilities `.hud-frame` (corner brackets, expand on `:hover`/`:focus-within`), `.spotlight` (radial gradient at `var(--x) var(--y)`), `.scan-link` (scan-line underline); color tokens `--primary` (green/cyan), `--warn` (amber); fonts: display sans for headings, JetBrains Mono kept.

- [ ] **Step 1: Replace tokens** in `index.css`: remove `--neon-purple`, `--cyber-pink`, accent purple; add `--warn`. Remove old glow/orb utilities after Task 7 stops using them (grep before deleting).
- [ ] **Step 2: Add utilities** above; all hover rules wrapped in `@media (hover: hover) and (prefers-reduced-motion: no-preference)`, with `:focus-visible` equivalents outside it.
- [ ] **Step 3: Update** `index.html` `theme-color` to the new primary hex; load display font with `display=swap`.
- [ ] **Step 4: Run** `npm run build && npm run lint` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: new visual identity tokens and HUD utilities`

### Task 4: 3D hero

**Files:**
- Create: `src/lib/webgl.ts`, `src/components/hero/HeroScene.tsx`, `src/components/hero/HeroFallback.tsx`
- Modify: `src/components/HeroSection.tsx`
- Test: `src/lib/webgl.test.ts`, `src/components/HeroSection.test.tsx`

**Interfaces:**
- Consumes: `profile`, `RESUME_URL`, `Magnetic`, `prefersReducedMotion`
- Produces: `canUse3D(): boolean` — false if `innerWidth < 768`, reduced motion, or `canvas.getContext("webgl2") ?? getContext("webgl")` is null.

- [ ] **Step 1: Write failing tests**

```ts
it("canUse3D false when no WebGL", () => { /* stub HTMLCanvasElement.prototype.getContext -> null, innerWidth 1280 */ expect(canUse3D()).toBe(false); });
it("canUse3D false under 768px", () => { /* innerWidth 500, getContext -> {} */ expect(canUse3D()).toBe(false); });
it("hero shows name and CTAs without 3D", () => {
  render(<HeroSection />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Raj Savaliya");
  expect(screen.getByRole("link", { name: /view projects/i })).toHaveAttribute("href", "#projects");
  expect(screen.getByRole("link", { name: /contact/i })).toBeInTheDocument();
  expect(screen.queryAllByRole("link", { name: /resume/i })).toHaveLength(RESUME_URL ? 1 : 0);
});
```

- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement.** `HeroSection`: HTML text + CTAs (View Projects, Resume if `RESUME_URL`, Contact) over `HeroFallback`; if `canUse3D()`, after `requestIdleCallback` (fallback `setTimeout 200`) render `<Suspense fallback={null}><HeroScene/></Suspense>` with `const HeroScene = lazy(() => import("./hero/HeroScene"))`, canvas fading in. `HeroScene`: ~120 nodes, edges to nearest neighbours, packets moving along edges, ~8% nodes amber; camera parallax from pointer; ScrollTrigger scrubs camera z back and opacity to 0 over the hero; `frameloop="demand"`-style pause when hero off-screen or `document.hidden`; on `webglcontextlost` unmount scene (fallback remains underneath).
- [ ] **Step 4: Run** `npm test && npm run build` — Expected: PASS; build output shows a separate `HeroScene-*.js` chunk containing three.
- [ ] **Step 5: Commit** `feat: interactive 3D network hero with fallback`

### Task 5: Navbar

**Files:**
- Modify: `src/components/Navbar.tsx`
- Create: `src/hooks/useActiveSection.ts`

**Interfaces:**
- Produces: `useActiveSection(ids: string[]): string | null` (IntersectionObserver, rootMargin `-45% 0px -50% 0px`)

- [ ] **Step 1:** Add scroll progress bar (1–2px scan line under nav, `scaleX` from ScrollTrigger progress, `transform-origin: left`); active link styled via `useActiveSection`, `aria-current="true"` on active link.
- [ ] **Step 2:** Mobile menu links close menu then call `scrollToHash`.
- [ ] **Step 3: Run** `npm test && npm run build && npm run lint` — Expected: PASS.
- [ ] **Step 4: Commit** `feat: navbar scroll progress and active section`

### Task 6: Projects section

**Files:**
- Create: `src/components/projects/ProjectCard.tsx`
- Modify: `src/components/ProjectsSection.tsx`
- Test: `src/components/ProjectsSection.test.tsx`

**Interfaces:**
- Consumes: `featuredProjects`, `otherProjects`, `Project`, `useSpotlight`, `SectionHeading`
- Produces: `<ProjectCard project variant="featured" | "compact" />`

- [ ] **Step 1: Write failing tests**

```ts
it("renders all 12 projects", () => { render(<ProjectsSection/>); for (const p of projects) expect(screen.getByText(p.title)).toBeInTheDocument(); });
it("repo links are real and open safely", () => {
  render(<ProjectsSection/>);
  const links = screen.getAllByRole("link", { name: /github/i });
  expect(links).toHaveLength(11);
  links.forEach(l => { expect(l).toHaveAttribute("target", "_blank"); expect(l).toHaveAttribute("rel", "noopener noreferrer"); });
});
it("focusing a featured card scrolls it into view", () => { /* spy Element.prototype.scrollIntoView, focus first featured card link, expect called */ });
```

- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement.** Featured: `gsap.matchMedia()` with `(min-width: 1024px) and (prefers-reduced-motion: no-preference)` pins the section and translates the card track by `-(track.scrollWidth - innerWidth)`; `invalidateOnRefresh: true`; reverts outside the query (vertical stack). Card links: GitHub `aria-label="View {title} on GitHub"`; no external-link button. Featured cards: `.hud-frame .spotlight`, tilt ≤ 6° on pointer (skip when `!canHover()`); `onFocus` calls `scrollIntoView({ block: "nearest", inline: "center" })`. Compact grid below the pinned area.
- [ ] **Step 4: Run** `npm test && npm run build` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: pinned featured projects and full project grid`

### Task 7: Restyle remaining sections

**Files:**
- Modify: `AboutSection.tsx`, `SkillsSection.tsx`, `ExperienceSection.tsx`, `CertificationsSection.tsx`, `ContactSection.tsx`, `Footer.tsx`, `src/index.css` (remove unused old utilities)
- Test: `src/components/Footer.test.tsx`

- [ ] **Step 1: Write failing test**

```ts
it("footer github goes to profile", () => {
  render(<Footer/>);
  expect(screen.getByRole("link", { name: /github/i })).toHaveAttribute("href", "https://github.com/rajsavaliya2301");
});
```

- [ ] **Step 2: Run** — Expected: FAIL (`https://github.com`).
- [ ] **Step 3: Implement.** Each section uses `SectionHeading` (`01 // About`, `02 // Skills`, `03 // Projects`, `04 // Experience`, `05 // Certifications`, `06 // Contact`); remove blurred orbs and gradient-glow wrappers; cards use `.hud-frame` + `.spotlight`; contact/footer links read from `profile`; primary Contact CTA wrapped in `Magnetic`. Text content unchanged. Delete old CSS utilities no longer referenced (`rg` each class first).
- [ ] **Step 4: Run** `npm test && npm run build && npm run lint` — Expected: PASS.
- [ ] **Step 5: Commit** `feat: restyle sections and fix footer GitHub link`

### Task 8: Verify in browser

- [ ] **Step 1:** `npm run build` — record main chunk size vs. before (baseline: run `npm run build` on the original commit first) and confirm `HeroScene` is separate.
- [ ] **Step 2:** `npm run dev`; check at 1440px: hero text visible before canvas; nav click to every section lands on its top (incl. Contact past the pin); Tab through featured cards keeps focus visible; resize 1440→900→1440 leaves no broken spacer.
- [ ] **Step 3:** At 390px width: no canvas, fallback visible, projects stack, no horizontal page scroll.
- [ ] **Step 4:** Emulate `prefers-reduced-motion: reduce`: no smooth scroll, no pin, headings static, no 3D.
- [ ] **Step 5:** `npm test && npm run lint` — Expected: PASS. Commit any fixes.
