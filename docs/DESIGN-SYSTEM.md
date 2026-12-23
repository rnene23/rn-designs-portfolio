# Design system — implementation baseline

Approved: refined Neo Brutalist, clean premium editorial design, bold typography, immersive but considered motion. Dark and light themes. Google Sans Flex headings (replaced Space Grotesk, 23 December 2026), Inter body. Base references: dark #0D0D0D, light #F5F5F5, lime #CAFF02. Lime is primarily accent; choose contrast-tested text colors and semantic tokens for both themes. Do not use lime body text on white without contrast verification.

## Token model
Implement CSS variables for background, surface, text, muted text, accent, accent foreground, border, focus, error, success and disabled. Map Tailwind utilities to these tokens. Establish typography, spacing, radius, shadows, layout gutters and motion tokens; precise numeric values are development-stage recommendations, not separately approved visual requirements. Start with a 4px spacing base and fluid type; review against mockup. Keep borders functional: field, focus, controls, comparison handles. Avoid gratuitous gradients, glass, card outlines or glow.

## Implemented tokens — EP-02 Step 5.3 (23 December 2026)
Source of truth: `src/app/globals.css`. Brand values are approved; every other value is a **proposal awaiting owner review** and may be tuned without changing token names. Components use semantic tokens and Tailwind utilities, never primitives or raw colours.

### Tiers
- **Primitive** `--rn-*`: the raw palette. Brand: `--rn-black` #0D0D0D, `--rn-paper` #F5F5F5, `--rn-lime` #CAFF02. Proposed supporting palette: `--rn-white` #FFFFFF; neutrals `--rn-neutral-100` #EBEBEB, `-200` #DEDEDE, `-300` #C7C7C7, `-400` #949494, `-500` #767676, `-600` #5C5C5C, `-700` #3D3D3D, `-800` #262626, `-850` #1F1F1F, `-900` #171717; `--rn-lime-700` #4D6200; `--rn-red-400` #FF7B6E, `--rn-red-700` #B3261E; `--rn-green-400` #4FD67A, `--rn-green-700` #1D7A3A. The `rn-` prefix avoids overriding Tailwind's default palette, which the retained starter page still uses.
- **Semantic** role variables, themed through `:root` (light) and `.dark` (dark). shadcn/ui variable names are kept so generated components work unchanged.
- **Utility** classes generated through `@theme inline`, for example `bg-surface`, `text-muted-foreground`, `text-accent-text`, `outline-focus`.

### Semantic colour mapping
| Token (utility) | Light | Dark | Use |
|---|---|---|---|
| `background` | paper #F5F5F5 | black #0D0D0D | Page |
| `foreground` | black | paper | Body text |
| `surface` / `surface-foreground` | white / black | neutral-900 #171717 / paper | Raised areas; `card`, `popover` and `sidebar` alias these |
| `primary` / `primary-foreground` | lime / black | lime / black | Main CTA (Start a Project) |
| `secondary` / `secondary-foreground` | neutral-200 / black | neutral-800 / paper | Secondary filled controls |
| `muted` / `muted-foreground` | neutral-100 / neutral-600 | neutral-850 / neutral-400 | Subdued areas, supporting text |
| `accent` / `accent-foreground` | lime / black | lime / black | Brand highlight fills (also shadcn hover highlight) |
| `accent-text` | lime-700 #4D6200 | lime | Lime-family text and icons on background or surface |
| `border` | neutral-300 | neutral-800 | Decorative dividers (no contrast minimum) |
| `input` | neutral-500 | neutral-500 | Field and control boundaries (functional; 3:1) |
| `focus` (= `ring`) | black | lime | Keyboard focus outline |
| `destructive` / `destructive-foreground` | red-700 / white | red-400 / black | Errors |
| `success` / `success-foreground` | green-700 / white | green-400 / black | Confirmation |
| `disabled` / `disabled-foreground` | neutral-100 / neutral-400 | neutral-850 / neutral-500 | Disabled controls |
| `primary-border` (added Step 5.6) | black | lime (matches the fill) | Edge of lime fills, so light-theme primary controls stand out from the page (17.83:1) |
| `overlay` (added Step 5.6) | black at 50% | black at 75% | Dialog/Sheet backdrop (no blur) |
| `scrim` / `scrim-foreground` / `scrim-muted` (added Step 5.8) | black / paper / neutral-300 | black / paper / neutral-300 | Text panels over photography (ProjectCard); dark in both themes so contrast never depends on the image |
| `chart-1…5` | lime-700, black, neutral-600/-400/-300 | lime, paper, neutral-400/-500/-700 | shadcn charts (unused) |

The token model's "error" is `destructive` (shadcn name); "text" and "muted text" are `foreground` and `muted-foreground`.

### Contrast verification (WCAG 2.x formula; values resolved from `globals.css`)
| Pair | Light | Dark | Target |
|---|---|---|---|
| foreground / background | 17.83 | 17.83 | 4.5 |
| foreground / surface | 19.44 | 16.44 | 4.5 |
| foreground / secondary | 14.45 | 13.88 | 4.5 |
| muted-foreground / background | 6.13 | 6.41 | 4.5 |
| muted-foreground / surface | 6.69 | 5.91 | 4.5 |
| muted-foreground / muted | 5.61 | 5.43 | 4.5 |
| muted-foreground / secondary | 4.97 | 4.99 | 4.5 |
| primary-foreground / primary (and accent pair) | 16.49 | 16.49 | 4.5 |
| accent-text / background | 6.29 | 16.49 | 4.5 |
| accent-text / surface | 6.86 | 15.21 | 4.5 |
| destructive / background | 6.00 | 7.69 | 4.5 |
| destructive / surface | 6.54 | 7.09 | 4.5 |
| destructive-foreground / destructive | 6.54 | 7.69 | 4.5 |
| success / background | 4.94 | 10.40 | 4.5 |
| success / surface | 5.39 | 9.59 | 4.5 |
| success-foreground / success | 5.39 | 10.40 | 4.5 |
| input / background | 4.17 | 4.28 | 3 (non-text) |
| input / surface | 4.54 | 3.95 | 3 |
| input / muted | 3.81 | 3.63 | 3 |
| focus / background | 17.83 | 16.49 | 3 |
| focus / surface | 19.44 | 15.21 | 3 |

All pairs pass. Notes for component work:
- **Light-theme primary fill:** lime on paper is 1.08:1. The button's black label (16.49:1) identifies it, so WCAG 1.4.11 is met, but the fill does not stand out from the page. Resolved at Step 5.6: the `primary-border` token gives lime fills a black edge in light theme (17.83:1) and a matching lime edge in dark.
- **Dark-theme focus on lime controls:** a lime outline directly on a lime control would be 1:1. The base rule's 2px `outline-offset` leaves a background-coloured gap, so the outline is always judged against `background` or `surface`. Components must keep that offset or provide an alternative.
- **Lime text in light theme:** use `text-accent-text` (lime-700), never `text-primary` or `text-accent`, for text on light backgrounds.
- **Disabled:** exempt from contrast minimums under WCAG; values chosen to read as unavailable (light 2.54:1, dark 3.63:1). Do not rely on colour alone.
- **Decorative borders** (`border`) carry no information. Use `input` or `foreground` where a boundary is functional.
- Ratios are for opaque colours. Opacity modifiers (for example `bg-input/30`, `ring-ring/50`) change contrast and must be re-checked where used.

### Spacing, radius, layout and motion
- **Spacing:** Tailwind's `--spacing: 0.25rem` is the 4px baseline (`p-1` = 4px, `p-4` = 16px); it is not redefined. Breakpoints use Tailwind's defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536 px).
- **Radius (proposal):** `--radius: 0.25rem` (4px, restrained, matches the mockup). shadcn-derived scale: `rounded-sm` 2.4px, `rounded-md` 3.2px, `rounded-lg` 4px, `rounded-xl` 5.6px, `rounded-2xl` 7.2px; `rounded-full` for pills.
- **Containers, padding, gutters and grid:** superseded by the Layout section (Step 5.7).
- **Motion durations (approved values):** `--duration-instant` 100ms, `--duration-fast` 150ms (equals Tailwind's default transition duration), `--duration-regular` 300ms, `--duration-medium` 500ms, `--duration-slow` 800ms, `--duration-cinematic` 1200ms. Use them as `duration-(--duration-regular)` in CSS; JavaScript animation (Motion/GSAP) reads the same values. Reduced motion collapses CSS durations globally (base layer).
- **Easing (proposal):** `ease-emphasized` = `cubic-bezier(0.16, 1, 0.3, 1)` for entrances; Tailwind's `ease-in`, `ease-out` and `ease-in-out` remain.
- **Shadows:** none defined. The approved direction avoids glow and decorative depth; use Tailwind's shadow scale only where elevation is functional (for example overlays), pending review.

## Typography — EP-02 Step 5.4 (23 December 2026)
Fonts are approved: **Google Sans Flex headings** (owner decision with the homepage wireframe, 23 December 2026; replaces Space Grotesk) and Inter body. The scale values, weights, line heights and letter spacing are **development-stage proposals for owner review**, to be checked against the mockup and real content.

### Font loading
- `next/font/google` in `src/app/layout.tsx`. Both are variable fonts: Inter (weights 100–900), Google Sans Flex (1–1000; only the weight axis is loaded), `latin` subset, `display: swap`. Files are downloaded at build time and self-hosted from `/_next/static/media`; browsers make no requests to Google. Only the Latin files are preloaded; other subsets load only when a page uses those characters.
- Fallback chain: `"Inter", "Inter Fallback", system-ui, Arial, sans-serif` . The Inter "Fallback" face are metric-adjusted local Arial generated by next/font (`size-adjust` and ascent/descent overrides), so body text shows immediately and shifts very little when the web font arrives. next/font has no metric overrides for Google Sans Flex yet, so headings use `adjustFontFallback: false` and fall back to plain system-ui; they may shift slightly when the font arrives (no fallback warning at build).
- Build dependency: next/font fetches from Google Fonts during `next build`. A build without network access fails rather than silently substituting fonts. CI and Vercel need outbound access to fonts.googleapis.com and fonts.gstatic.com.
- Geist and Geist Mono were removed. Monospace text (`font-mono`, `code`) uses Tailwind's default system monospace stack; no mono web font is loaded.

### Font roles (utilities)
| Utility | Variable | Family | Use |
|---|---|---|---|
| `font-sans` (default on `html`) | `--font-inter` | Inter | Body text, UI, forms, buttons |
| `font-heading` (shadcn name; default on h1–h6) | `--font-google-sans-flex` | Google Sans Flex | Headings, card and section titles |
| `font-display` | `--font-google-sans-flex` | Google Sans Flex | Hero and display text |
| `font-mono` | Tailwind default | System monospace | Code |

### Type scale
Each `text-*` utility sets size, line height, letter spacing and weight together; individual `leading-*`, `tracking-*` and `font-*` utilities can still override them. Sizes interpolate linearly between 320px and 1440px viewports with `clamp(min rem, rem + vw, max rem)`. The rem component respects browser text-size settings, and max ≤ 2 × min keeps 200% zoom achievable (WCAG 1.4.4). Tailwind's own `text-xs`…`text-9xl` remain available.

| Utility | Font | Size 320 → 1440px | At 390 / 768 / 1024 | Line height | Tracking | Weight |
|---|---|---|---|---|---|---|
| `text-display` | Google Sans Flex | 40 → 80px | 42.5 / 56 / 65px | 1 | −0.03em | 700 |
| `text-h1` | Google Sans Flex | 36 → 60px | 37.5 / 45.6 / 51px | 1.05 | −0.025em | 700 |
| `text-h2` | Google Sans Flex | 30 → 48px | 31 / 37 / 41px | 1.1 | −0.02em | 700 |
| `text-h3` | Google Sans Flex | 22 → 30px | 22.5 / 25 / 27px | 1.2 | −0.01em | 600 |
| `text-h4` | Google Sans Flex | 18 → 22px | 18 / 19.6 / 20.5px | 1.3 | −0.005em | 600 |
| `text-body` | Inter | 15px fixed (owner, 23 Dec 2026: description text 15px; was 16 → 18px) | 15 / 15 / 15px | 1.6 | 0 | 400 |
| `text-caption` | Inter | 13 → 14px | 13 / 13.4 / 13.6px | 1.45 | +0.01em | 400 |
| `text-button` | Inter | 14 → 16px | 14 / 14.8 / 15.3px | 1.25 | +0.005em | 600 |

### Element defaults (base layer)
- `body`: Inter, `text-body`, foreground colour.
- `h1`–`h4`: Google Sans Flex with `text-h1`…`text-h4`; `h5`/`h6`: Google Sans Flex at body size, weight 600. Headings use `text-wrap: balance`; `p`, `li` and `figcaption` use `text-wrap: pretty`.
- `small` and `figcaption`: `text-caption`.
- Heading level and visual size are independent: choose the element for document outline and a `text-*` class for appearance (for example the homepage hero is an `h1` styled `text-display`). Utilities override these defaults.
- Readability: body text stays at or above 16px at every width, and long-form text should be limited to `max-w-prose-width` (65ch). At 320px the display size (40px) is estimated to fit the longest hero word, "experiences" (11 characters), within the 288px content width; verify with real copy in EP-03.

### Bento tile tokens — homepage wireframe (23 December 2026, proposals for owner review)
Added for the owner's homepage wireframe (`docs/design-reference/Home page.jpg`, git-ignored):
| Token / utility | Light | Dark | Use |
|---|---|---|---|
| `bg-inverse` / `--inverse` | black #0D0D0D | neutral-800 #262626 | High-contrast tiles (dark project card, case-study visual, final CTA band, selected tab, header CTA) |
| `text-inverse-foreground` | paper | paper | Text on inverse tiles |
| `text-inverse-muted` | neutral-300 | neutral-300 | Secondary text on inverse tiles |
| `rounded-tile` / `rounded-panel` | 28px / 36px | same | Tile and panel corners |
| `shadow-tile` / `--tile-shadow` | soft black drop shadow | deeper shadow | Elevation of floating tiles (header and footer pills, cards, panels) |

In dark mode inverse tiles are raised grey rather than black, so they stay distinct from the black page; lime and paper text keep their contrast. Button gained `inverse` (black pill) and `inverse-outline` (outline on an inverse band) variants. This supersedes the "Shadows: none defined" note above for tiles only.

### Motion layer — homepage motion pass (23 December 2026, proposal for owner review)
Implements `docs/MOTION-SPEC.md`: CSS for states, entrances and scroll reveals; **GSAP 3.15.1** and **Motion 15.0.3** (installed with owner approval, 23 December 2026, exact versions) for the pointer effects, the process sequence and the carousel. Defined in `globals.css` §6; helpers in `src/features/motion/`. Everything is gated by `prefers-reduced-motion: no-preference`; with reduced motion all content is static and visible immediately and pointer effects are off. Hover lifts apply only to `(hover: hover)` devices, so taps never leave a tile lifted.
| Hook | Behaviour | Used on |
|---|---|---|
| `data-enter` (+ `--enter-index`) | Load entrance: rise 24px and fade, 800ms, 90ms stagger; `data-enter="pop"` scale pop | Hero copy, CTAs, tiles; lime full stop |
| `data-reveal` + `ScrollReveal` (GSAP ScrollTrigger) | One-shot reveal: rise 32px and fade, 0.7s, as soon as the element's top enters the viewport; elements entering together follow each other (0.08s stagger). Never fades out again. Only elements still below the viewport are hidden, so nothing visible flashes; revealed elements get `data-revealed`. Replaced the first, scroll-linked version, which left on-screen content partly transparent (audit 23 Dec: headings at 55–65% opacity, process cards at 0%) | Section headings, project tiles, case study, progression viewport and stages, process cards, final CTA |
| `ParticleField` (canvas, no library) | Cursor avoidance wave: a dot grid behind the hero; dots slide away from the mouse within 150px and spring back with a slight overshoot, fast movements send expanding ripples, displaced dots grow and turn `--accent-text`. Decorative (`aria-hidden`, no pointer events). Mouse/trackpad with motion allowed only, otherwise a static grid. Animates only while dots move; pauses off screen and in hidden tabs; follows the theme | Hero background |
| `ServicesBento` (owner's pick, Option A, 23 Dec 2026) | Creative services as three tiles (surface, lime, inverse). From xl (1280px) a row: pointing at, focusing or clicking a tile opens it (widens 1 → 2.3, lifts 6px, plus turns to a cross, illustration pops in, description fades in, pills rise in turn). Below xl: stacked, the open tile expands downwards. Title buttons carry aria-expanded/aria-controls; closed details are aria-hidden. Replaces `ServicesTabs` on the homepage | Services section |
| `Spotlight` + `.cta-spotlight` | A soft lime glow follows the mouse across the final CTA band (mouse, motion allowed only); the band's headline, line and CTAs rise in turn | Final CTA |
| Section headings, footer, mobile menu | Section headings and the footer pill use the one-shot reveal; reveal starts are capped just below the maximum scroll so elements at the page end still reveal. Mobile menu links slide in one after another when the menu opens | Design progression and process headings, footer, mobile menu |
| `data-slide` = next / prev / up | One-shot slide-in when content remounts | Service tab panels and pills |
| Carousel (Motion) | `AnimatePresence` slides in the direction of travel (visual 35% with slight zoom, 600ms; details 24px, 280ms, `mode="wait"`); visual swipes or drags sideways (60px or 400px/s; `touch-action: pan-y`); no animation on load; `MotionConfig reducedMotion="user"` | Case studies |
| `ScrollState` → `html[data-scrolled]` | Floating header is sticky and **always visible** (owner decision, 23 Dec: no hide on scroll); it gains elevation after 24px. `scroll-padding-top` keeps in-page jumps clear of it | `(site)/layout.tsx` |
| `.scroll-progress` | Lime reading-progress line on the header pill (`scroll(root)` timeline) | Header (floating) |
| `HeroTilt` (GSAP `quickTo`) + `.hero-cluster` | lg+, mouse/trackpad only: ±6° pointer parallax, eased 0.9s on the tilted cluster; hovered tiles lift 40px towards the viewer | Hero |
| `.work-tile` (`--lean`) | lg+: fan-out rotateY; hover or focus straightens, lifts 12px and scales 1.02. Below lg: 6px lift | Selected work |
| `Magnetic` (GSAP `quickTo`) | Mouse only: up to 10px pull towards the pointer, elastic spring-back on leave | Start a Project (hero, final CTA), Request My Résumé (final CTA) |
| `.tile-hover` | 4px lift with deeper shadow | Process cards |
| Theme switch | View Transitions circular reveal from the switch (650ms); instant without support or with reduced motion | Header (the floating footer no longer shows a switch, owner decision 23 Dec) |
| Design progression (`progression-compare.tsx`) | Intro: when the viewport first scrolls in, the dividers sweep from the right edge to 33% / 67% (1.2s). Buttons and keys glide; dragging follows the pointer directly | Design Progression |
Small CSS states: nav link underline fades and slides in; arrows nudge on hover (CTAs, View all projects, carousel buttons); service tab plus icon rotates, active tab arrow slides in; CTA pills press to 0.97. The hero load entrance stays CSS on purpose: it plays from the server HTML before JavaScript loads, whereas a GSAP entrance would show the content, hide it at hydration and replay it. Cost: GSAP + ScrollTrigger + Motion add roughly 70–80 KB compressed JavaScript to the homepage (measured from build chunks; record against the Lighthouse target, NFR-003).

### Design progression comparison — RN-016 (23 December 2026, proposal for owner review)
- Project: **Recova** dashboard concept (owner's mockup, `docs/design-reference/Dashboard-light.jpg` and `-dark.jpg`). High-fidelity stage = the mockup as WebP with the avatar photo replaced by an initial, in light and dark versions that follow the site theme. Stored in `public/images/progression/recova/`, **git-ignored until the owner approves publishing it**.
- Information architecture = an animated **user-flow sitemap** (`progression-flow.tsx`): pills for start/end, solid boxes for pages, dashed boxes for page sections, lime diamonds for decisions (Yes/No branches), a dashed loop back to Messages, and a legend. Motion (allowed only): shapes pop in step by step, each connector draws itself towards the next shape and its arrowhead lands as it finishes, then a lime pulse runs along the connectors twice and stops (no endless motion, WCAG 2.2.2). Held until on screen (`data-flow-state`); on first view it plays full width for 2.4s before the dividers sweep in. Reduced motion: shown complete and static.
- Low-fidelity stage drawn in SVG (`progression-art.tsx`) on the mockup's 2592 × 1674 pixel grid, every block over the matching region. All layers use top-anchored cover scaling and are clipped, never resized.
- Controls: two `role="slider"` dividers labelled by the stages they separate; drag with pointer capture (cancel and lost capture handled), ←/→ 2%, PageUp/PageDown 10%, Home/End; cannot cross, minimum 8% per stage while dragging; handles stay grabbable at the edges. Only the handles set `touch-action: none`. Nothing sits under the viewport (owner, 23 Dec 2026: the hint, "Reset comparison", "View full stage" and the three stage descriptions were removed). Below md the stages stack as previews with name chips. A visually hidden list gives screen readers each stage's name, description and image alternative.
- Below md: the three stages stacked as full previews (spec narrow-screen alternative); the drawn stages are small to read there.
- Verified in headless Chrome: drag 67→82%, drag across stops at 41%, keyboard, edge, reset, full stage, dark image, intro sweep, reduced motion (no intro, no glide).

## Themes — RN-017, EP-02 Step 5.5 (23 December 2026)
### Behaviour
- **Default:** the visitor's OS preference (`prefers-color-scheme`), followed live while no choice is stored.
- **Override:** the theme switch stores an explicit `light` or `dark` in `localStorage` under `rn-theme`. It persists across reloads, visits and client-side navigation, and syncs across open tabs. No cookie is used, so pages stay statically prerendered. (Privacy policy, RN-009: this is a strictly functional preference stored only on the device.)
- **No flash:** next-themes inserts a small blocking script at the start of `<body>` that sets the `.dark` class and `color-scheme` on `<html>` before any visible content is parsed. `<html>` has `suppressHydrationWarning` (it applies to that element only). The script is rendered as `text/plain` on the client to avoid React's development `<script>` warning; it only needs to run from the server HTML.
- **Mechanics:** the `.dark` class on `<html>` switches the semantic tokens (see Implemented tokens); Tailwind's `dark:` variant follows the same class. Components never read the theme to choose colours; they use tokens.
- **Transition:** `body` background and text colours transition for `--duration-fast` (150ms, `ease-out`), the same timing as Tailwind's `transition-colors`, so surfaces change together. Reduced motion collapses this and all other CSS transitions.
- **Returning to system:** there is no public "use system setting" option yet. A visitor who chooses a theme keeps it until they choose again. Proposal for owner review: add a "System" option (for example in a menu or a third segment) if wanted.

### Implementation
- `src/features/theme/theme-provider.tsx`: client wrapper around next-themes (`attribute="class"`, `defaultTheme="system"`, `enableSystem`, themes `light`/`dark`, `storageKey="rn-theme"`), mounted once in the root layout.
- `src/features/theme/theme-switch.tsx`: reusable `ThemeSwitch` (accepts `className`), the sun/moon pill shown in the mockup footer.
  - Semantics: native `<button role="switch">` with accessible name "Dark theme" and `aria-checked`. Tab to focus; Enter or Space toggles. Icons are decorative (`aria-hidden`).
  - Size: 60 × 32px (above the WCAG 2.5.8 minimum of 24 × 24px). `border-input` boundary (3:1 or better in both themes); `hover:border-foreground`.
  - Hydration: the thumb position and icon colours come from the `.dark` class through CSS, so they are correct on first paint. `aria-checked` is computed after hydration (`useSyncExternalStore`), so server and client markup match.
  - Thumb: `bg-foreground` behind the active icon (active icon `text-background`, 17.8:1; inactive icon `text-muted-foreground`, 6.13:1 light and 6.41:1 dark on the page background; above 3:1 for non-text graphics). Slides with `--duration-regular` and `ease-emphasized`. Forced-colours mode uses system `Highlight` colours.
  - Focus: the global `:focus-visible` outline (lime in dark, black in light, 2px offset).
- `src/app/dev/theme/` (`/dev/theme`): **development-only** preview with the switch, a state readout, "Reset to system", semantic colour swatches and type samples. In production builds it returns 404 with `noindex` and no page title; remove it once real pages use the switch.

### Verification (headless Chrome via the DevTools protocol, 23 December 2026)
- Production build (`next start`), 11/11 checks: OS dark → dark and OS light → light with no stored choice; body colours `#0D0D0D`/`#F5F5F5` follow the tokens; `color-scheme` matches; a stored choice overrides the OS; in both cases the `.dark` class was applied before the first visible body element was parsed (no flash); `/dev/theme` returns 404; no console errors or warnings.
- Development (`next dev`, `/dev/theme`), 44/44 checks: correct `aria-checked` and name; Tab reaches the switch; 2px focus outline (lime in dark, black in light); Space and Enter toggle and persist; explicit choice survives reload with the OS set the other way; theme kept across client-side navigation; reset to system follows live OS changes; reduced motion collapses the thumb and body transitions; rendered colour contrast matches the token table in both themes; no hydration or console warnings.

## Components — EP-02 Step 5.6 (23 December 2026)
shadcn/ui primitives (Radix base, `radix-nova` style) in `src/components/ui/`, added with the shadcn CLI 4.24.1 and then customised. No dependencies were added: everything uses the already-installed `radix-ui`, `class-variance-authority`, `lucide-react` and `cn`. All imports use `@/lib/utils` for `cn`. Deferred until needed: Accordion, Tooltip, Skeleton. Visual values are development-stage proposals for owner review.

### Shared rules
- **Colours:** semantic tokens only; no raw colours in components (the CLI's `bg-black/10` overlay, `dark:bg-input/30` tints and lime `text-primary` links were replaced).
- **Focus:** every component uses the global `:focus-visible` outline (2px, `--focus`, 2px offset). The CLI's `outline-none` + 50% `ring` replacements were removed, because the ring was below 3:1 and disappears in forced-colours mode. The only `outline-none` is on the Dialog/Sheet panels, which are not interactive.
- **Edges and depth:** borders instead of shadows, rings or blur ("avoid glass and glow"). Radii come from `--radius` (4px): `rounded-md` 3.2px for controls, `rounded-lg` 4px for panels, `rounded-sm` 2.4px for badges and options.
- **Motion:** colour changes use `--duration-fast`; Select uses `--duration-instant`; Dialog `--duration-fast`; Sheet `--duration-regular` with `ease-emphasized`. Reduced motion collapses all of them (verified).
- `src/components/ui/styles.ts` holds the shared field and overlay class strings, so Input, Textarea and Select (and Dialog and Sheet) cannot drift apart.

### Button (`button.tsx`)
| Variant | Default | Hover | Use |
|---|---|---|---|
| `default` | lime fill, black label, `primary-border` edge | lime at 85% | Start a Project; one per view |
| `outline` | transparent, foreground border and label | inverts (foreground fill, background label); also when `aria-expanded` | Request My Résumé, secondary actions |
| `secondary` | secondary fill | secondary at 80% | Low-emphasis filled actions |
| `ghost` | transparent | muted fill | Icon buttons, toolbars, close buttons |
| `destructive` | solid destructive fill and foreground | destructive at 90% | Discard, delete |
| `link` | `accent-text` label | underline | Inline, button-shaped links |

- Sizes (minimum heights; labels may wrap, balanced and centred, and buttons may shrink to the available width when text is enlarged, Step 5.7): `xs` 28px (caption text), `sm` 36px, `default` 44px, `lg` 48px; square `icon-xs` 28, `icon-sm` 36, `icon` 44, `icon-lg` 48px. All meet the 24 × 24px target minimum; `default`/`icon` meet 44px. Icon-only buttons need `aria-label`.
- States: `active` presses down 1px (except menu triggers); `disabled` uses the disabled tokens and ignores the pointer; `aria-invalid` gives a destructive border.
- `loading`: keeps the button focusable (focus is not lost during submission), sets `aria-busy` and `aria-disabled`, shows a decorative spinner before the unchanged label, detaches `onClick` and renders `type="button"` so it cannot submit its form. Forms must still prevent duplicate submission themselves. Not available with `asChild`.
- `asChild` renders the child (for example a Next.js `Link`) with button styles. Button has no client-side code of its own, so Server Components can use it.

### Fields: Input, Textarea, Label, Select
- Shared field style: transparent fill, `border-input` boundary (3:1 or better), body text size (16px or more, so iOS does not zoom), at least 44px tall with a 1.5rem single-line height, so fields stay 44px at normal sizes and grow with enlarged text (Textarea at least 112px, grows with content, vertical resize). Hover and focus darken the boundary to `foreground`; focus also shows the global outline. `aria-invalid` gives a destructive boundary, which must be paired with a visible message linked through `aria-describedby`. Disabled uses the disabled tokens.
- **Label**: caption size, semibold; associate with `htmlFor`; dims when its peer control or `data-disabled` group is disabled.
- **Select**: Radix listbox with full keyboard support. The trigger uses the field style (`aria-expanded` darkens the boundary); the dropdown has a `border-input` edge on `popover`; the highlighted option uses `accent` (black on lime, 16.49:1); disabled options use `disabled-foreground` and expose `aria-disabled`. Label the trigger with `<Label htmlFor>` on its id.

### Badge (`badge.tsx`)
Uppercase caption text, semibold, wide tracking, at least 24px tall (wraps rather than clipping when text is enlarged), `rounded-sm`. Variants: `default` (lime with `primary-border`), `secondary`, `outline` (use for the required "Concept" project label), `success`, `destructive`. Static by default; with `asChild` it can wrap a link, which then gets hover and focus styles.

### Dialog and Sheet (`dialog.tsx`, `sheet.tsx`)
- Radix Dialog provides modal semantics (labelled by the title, described by the description), focus trapping, Escape to close and focus return to the trigger. Always include a Title, visually hidden if necessary.
- Panel: `popover` surface, `border-border` edge, no shadow. The backdrop uses the `overlay` token with no blur. The close button is a ghost `icon-sm` Button named "Close".
- **Dialog** (planned for the enquiry form): centred, up to 512px wide, scrolls internally up to the viewport height minus 2rem, so it stays usable on mobile. Title at `text-h4`, description in muted body text. The footer stacks on mobile and aligns right from `sm`. Confirming the discard of incomplete values is part of the enquiry feature (EP-05).
- **Sheet** (planned for mobile navigation): `side` = top, right (default), bottom or left. Side panels are 85% wide, up to 384px from `sm`; top and bottom panels are at most 85% of the viewport height. Scrolls internally.

### Separator (`separator.tsx`)
1px `border` token, horizontal or vertical. Decorative by default (hidden from assistive technology); pass `decorative={false}` when it carries meaning.

### Verification (headless Chrome via the DevTools protocol, `next dev`, `/dev/components`, 23 December 2026): 69/69 checks
- Label contrast for every Button variant in default and hover states, both themes (lowest: destructive hover 5.65:1 in light; primary hover 11.97:1 in dark). Primary edge 17.83:1 against the light page; outline boundary 17.83:1.
- Input placeholder 6.13:1 / 6.41:1, boundary 4.17:1 / 4.28:1; 44px tall, 17.7px text at 1280px width; invalid boundary uses `destructive` and the error is linked through `aria-describedby`. Every Badge variant 5.39:1 or better.
- Disabled tokens applied. Loading button: `aria-busy`, `aria-disabled`, still focusable, spinner hidden from assistive technology, label kept, clicking does not submit its form.
- Tab order reaches every control with the 2px lime outline (dark) and no ring shadow.
- Select: Space opens, arrows move to a lime-highlighted option (16.49:1), Enter selects and returns focus; disabled option exposes `aria-disabled`.
- Dialog: labelled and described, focus moves inside, Tab and Shift+Tab are trapped, Escape closes and returns focus to the trigger, overlay token with no blur. Sheet: same semantics, Escape and focus return.
- Reduced motion collapses Dialog and overlay animations and stops the spinner. No console errors or warnings.
- `/dev/components` is development-only (404, `noindex`, no title in production), like `/dev/theme`.

## Layout — EP-02 Step 5.7 (23 December 2026)
Tokens are in `src/app/globals.css` ("Responsive layout tokens"). Components: `src/components/layout/`. Padding and gutter values are the owner's proposed figures; section spacing is a development-stage proposal for review.

### Breakpoints and tokens
Mobile-first, on Tailwind's `md` (48rem = 768px) and `lg` (64rem = 1024px) breakpoints. The reference widths are 390, 768 and 1440px. Within each range the columns are fluid fractions, so the layout scales smoothly between the reference widths; the token values change at the breakpoints.

| Range | Columns | Page padding `--page-padding` | Gutter `--gutter` | Section `--section-space` | Compact `--section-space-compact` |
|---|---|---|---|---|---|
| Mobile, < 768px (reference 390) | 4 | 20px | 16px | 4rem (64px) | 2.5rem (40px) |
| Tablet, 768–1023px (reference 768) | 8 | 32px | 20px | 5rem (80px) | 3rem (48px) |
| Desktop, ≥ 1024px (reference 1440) | 12 | 64px | 24px | 7.5rem (120px) | 4rem (64px) |

- **Maximum width:** `max-w-page` = 90rem (1440px, including page padding), so content is at most 1312px wide and centred above 1440px. Long-form text: `max-w-prose-width` (65ch).
- **Units:** padding and gutters are px, so enlarged text keeps its horizontal room. Section spacing is rem and scales with text. Breakpoints are rem, so a larger browser text size switches to the narrower layout (at a 32px default font size the desktop grid starts at 2048px). That is intended reflow behaviour.
- Tablet 1023px vs desktop 1024px: desktop padding (64px) starts with the 12-column grid. At 1024px, columns are 52.7px wide.

### Utilities
| Utility | Effect |
|---|---|
| `layout-grid` | `display: grid`, `repeat(var(--grid-columns), minmax(0, 1fr))` (4 / 8 / 12), `gap: var(--gutter)` |
| `px-page-padding` | page side padding (20 / 32 / 64px) |
| `gap-gutter`, `gap-x-gutter`, `gap-y-gutter` | gutter (16 / 20 / 24px) |
| `py-section`, `py-section-compact` | section spacing |
| `max-w-page`, `max-w-prose-width` | width limits |

- Place grid children with Tailwind spans whose value never exceeds the current column count, for example `col-span-4 lg:col-span-6` (half on desktop, full width below), `col-span-4 md:col-span-8 lg:col-span-4` (sidebar), `col-span-4 lg:col-span-3` (cards: 1 / 2 / 4 per row) or `col-span-full`. A larger span would create extra implicit columns.
- The padding utility is `px-page-padding`, not `px-page`: in Tailwind 4 `max-w-*` also reads spacing tokens, so a `--spacing-page` token silently overrode `max-w-page` (found by the browser test and fixed).
- The Step 5.3 fluid `--gutter` clamp (previously used as page padding) is replaced: `--gutter` is now the column gutter and `--page-padding` the side padding.

### Components
- **`Container`** (`container.tsx`): `mx-auto w-full max-w-page px-page-padding`; `as` renders `div` (default), `header`, `footer`, `main` or `nav`. Combine with `layout-grid` for column layouts.
- **`Section`** (`section.tsx`): a `<section>` band with `spacing` = `default` | `compact` | `none` and an inner Container (`containerClassName` styles it). Backgrounds on the Section span the full viewport width. `bleed` omits the inner Container for edge-to-edge media; the content then adds its own Container. Give it `aria-labelledby` pointing at its heading when it should be a named region.
- No Grid component: `layout-grid` plus Tailwind spans is enough, and a wrapper would add nothing.

### Reflow and text resizing (changes made in this step)
- `body` now uses `overflow-wrap: anywhere` (was `break-word`). It also lowers min-content widths, so flex and grid items holding long words or URLs shrink and wrap instead of forcing horizontal scrolling.
- Button labels may wrap (balanced, centred) and buttons may shrink to the available width; sizes are minimum heights. Inputs and the Select trigger use minimum heights with a rem line height (44px at normal sizes). The Select trigger no longer forces one line; its value is still clipped to one line. Badges wrap rather than clip. At normal text sizes nothing changes visually (all component checks still pass).

### Verification (headless Chrome via the DevTools protocol, `next dev`, 23 December 2026): 205/205 checks
- Widths 320, 360, 390, 480, 600, 767, 768, 900, 1023, 1024, 1200, 1440 and 1920px on `/dev/layout`, `/dev/components`, `/dev/theme` and the starter page `/`: no horizontal overflow.
- `/dev/layout` measured at every width: column count (4 / 8 / 12) and visible overlay, equal fluid column widths (for example 75.5px at 390, 70.5px at 768, 87.33px at 1440), padding on both sides, gutter, section spacing, cards per row (1 / 2 / 4), full-bleed band equals the viewport width, and content capped at 1440px at 1920px.
- 200% text (Chrome default font size 32px, which also moves the rem breakpoints) at 320, 390, 768, 1024 and 1440px on all four pages: no horizontal overflow; the layout falls back to 4 columns as intended; body text 32–33px.
- Regression: the component (69/69) and theme (44/44) suites pass after the reflow changes.
- No console errors or warnings from project code. The starter page logs Next.js image aspect-ratio warnings under 200% text only. That comes from create-next-app's own markup (`h-5` in rem with a fixed `w-[100px]`), which is due to be replaced in EP-03.
- `/dev/layout` is development-only (404, `noindex`, no title in production).

## Reusable patterns — EP-02 Step 5.8 (23 December 2026)
Molecules and organisms built from the Step 5.6 primitives, the semantic tokens, the type scale, ThemeSwitch and the Step 5.7 layout components. All are Server Components unless marked **client**. Header and Footer are shown only on the development showcase `/dev/patterns`; they are not in the root layout until EP-03. Nothing here implements the homepage, carousel, design progression, enquiry submission, résumé request or advanced motion.

### Files
| Folder | Components |
|---|---|
| `src/components/navigation/` | `NavigationLink` (client), `BrandLink`, `Header`, `MobileNavigation` (client), `Footer` |
| `src/components/sections/` | `SectionHeading`, `CTAGroup` |
| `src/components/cards/` | `ProjectCard`, `ServiceCard`, `ProcessCard` |
| `src/components/forms/` | `FormField` |
| `src/content/navigation.ts` | Typed `NavItem` lists: `headerNavigation` (Projects, About, Contact) and `footerNavigation` (Home, Services, Work → /projects, About, Contact, Privacy), per PRD §6 |

### Components, props and states
- **NavigationLink** (client): `href`, `variant` = `inline` (header and footer; body text, 44px tall hit area) | `block` (mobile menu; H3 rows, at least 48px), `exact` (default true for "/", otherwise prefix matching so /projects stays current on /projects/[slug]), plus every next/link prop (for example `onClick`). Its styles are exported as `navigationLinkVariants` from `navigation-link-variants.ts` (a module without "use client", Step 5.9), so Server Components can style plain in-page anchors the same way.
  - States: rest; hover (2px underline in `muted-foreground`); focus-visible (global outline); current page (`aria-current="page"` with a persistent `accent-text` underline, so it never relies on colour alone).
  - It reads `usePathname()`. Under `cacheComponents`, wrap it or a parent in `<Suspense>` on routes whose params aren't known at build time.
- **BrandLink**: `label` (accessible name, default "RN Designs home"). It renders the "RN." text wordmark, an H3-size display font with an `accent-text` full stop, as a placeholder until the approved logo asset arrives.
- **Header**: `items` (default `headerNavigation`), `actions` (ReactNode, normally Start a Project), `sticky` (default false), `mainContentId` (renders a "Skip to content" link as the first focusable element, visible on focus) and `className`.
  - From md (768px), the links sit inline in `<nav aria-label="Main">` and the menu button hides.
  - `actions` appear in the bar from sm (640px) and always inside the mobile menu, so pass elements that can render twice (no fixed ids).
  - Tab order: skip link, home, Projects, About, Contact, Start a Project.
- **MobileNavigation** (client): `items`, `actions`, `showThemeSwitch` (default true), `closeOnDesktop` (default true; added Step 5.9 so a standalone menu can stay open at desktop widths), `className` (for the trigger).
  - The trigger is a ghost icon Button named "Open menu", with `aria-haspopup="dialog"` and `aria-expanded` from Radix.
  - It opens a right-hand Sheet titled "Menu", containing a `nav` with block links, then the actions and a theme row.
  - Focus is trapped while it's open. Escape or the close button returns focus to the trigger.
  - The menu also closes when a link is chosen and when the viewport widens to md.
- **Footer**: `items` (default `footerNavigation`), `description` (approved statement), `legal` (small print, for example a copyright line supplied by the page), `showThemeSwitch` (default true) and `className`.
  - Layout: stacked on mobile, one row from lg, with `<nav aria-label="Footer">` and a decorative `border-border` divider.
  - Footer computes no dates: reading the current time would make prerendered pages dynamic.
- **SectionHeading**: `title`, `id` (for `aria-labelledby` on a Section), `as` = h1 | h2 (default) | h3, `eyebrow` (uppercase caption in `accent-text`), `description` (muted, max 65ch), `layout` = `stacked` | `split` (title on the left, description in columns 9–12 from lg), `children` (for example a CTAGroup) and `className`. It aligns to `layout-grid`.
- **CTAGroup**: `align` = start | center | end, `stack` = `mobile` (default: stacked full-width buttons below 640px, a wrapping row above) | `row`, and `label` (adds `role="group"` and an accessible name). It only lays out its children: put Start a Project (default Button, with an arrow icon) first and Request My Résumé (outline Button) second.
- **ProjectCard**: `title`, `category`, `summary`, `href`, `image` (`{ src, alt }`, rendered with next/image `fill`; omit it to show the labelled "Image placeholder"), `status` = authorized | concept (concept shows a visible **Concept** badge), `headingLevel` (h2 | h3 | h4, default h3; h4 added Step 5.9), `sizes` (default matches 1 / 2 / 4 per row), `preload` (Next 16's replacement for `priority`) and `className`.
  - Shape: a tall card (4:5, 3:5 from lg) with the text on a `scrim` panel at 90% opacity, plus a fade above it, so text contrast doesn't depend on the photo in either theme.
  - Link: the whole card is one link (the title's link is stretched over the card), a single Tab stop whose accessible name is the title. Keyboard focus outlines the whole card.
  - Hover: the image scales up 3% (500ms, emphasized easing) and the arrow nudges. Reduced motion collapses both.
- **ServiceCard**: `icon` (Lucide component, decorative), `title`, `description`, `href` (optional; if set, the card becomes one link with hover underline and a whole-card focus outline), `headingLevel` (default h3) and `className`. No border, following the mockup.
- **ProcessCard**: `step` (shown as "01", decorative), `icon`, `title`, `description`, `as` = `li` (default; place inside an `<ol>` so the order is announced) | `div`, `headingLevel` (h3 | h4) and `className`. Not interactive.
- **FormField**: `label`, `children` (a render function receiving `{ id, aria-describedby, aria-invalid, aria-required }` to spread onto Input, Textarea or SelectTrigger), `description`, `error`, `required`, `id` (generated with `useId` when omitted) and `className`.
  - Wiring: the label targets the control, and the description and error are referenced through `aria-describedby`.
  - Required fields show "(required)" as text and set `aria-required`.
  - Errors add `aria-invalid` (destructive boundary), an icon and a message.
  - Validation and submission belong to EP-05; FormField only presents state.

### Fix to class merging (affects Step 5.6 primitives)
`cn` didn't know the custom type tokens. It treated `text-h3`, `text-body`, `text-caption` and `text-button` as colours and dropped them whenever a colour class followed. So, until now:
- Buttons rendered at body size instead of `text-button` (16px, weight 600).
- Badges and Labels rendered at body size instead of caption size.
- Heading sizes passed through `cn` were lost.

`src/lib/utils.ts` now builds `cn` with `createCn` from `cn/config`, registering the font-size, spacing (`page-padding`, `gutter`, `section`, `section-compact`) and container (`page`, `prose-width`) tokens. No dependency changed.

Measured after the fix:
- Button: 16px / 600.
- Badge and Label: 14px caption. Badges are now 26px tall: a 24px minimum plus padding.
- Inputs and the Select trigger: still 44px tall, with 18px text.

Keep the lists in `utils.ts` in step with new `--text-*`, `--spacing-*` and `--container-*` tokens.

### Placeholder content
All showcase copy is labelled placeholder content: three "Placeholder project" cards (Concept), a fourth card that tests the image path with the retained starter asset `/vercel.svg`, the approved service-group and process-step names with placeholder descriptions, and a placeholder footer statement. The Start a Project and Request My Résumé buttons there open a development-only dialog explaining which epic delivers them; nothing is submitted and no email is opened. No portrait, client material, real contact details or résumé are used. Links to /projects, /about, /contact, /services and /privacy show the not-found page until those routes exist.

### Verification (headless Chrome via the DevTools protocol, `next dev`, 23 December 2026): 114/114 checks, run in dark and light themes
- **Landmarks:** one banner, one main, one contentinfo and one h1. The visible navs are labelled "Main", "Navigation link examples" and "Footer".
- **Header at 1440px:**
  - Inline links point to /projects, /about and /contact; the menu button is hidden; sticky works.
  - Tab order is correct.
  - The skip link is visible on focus and moves focus to main.
  - The Start a Project placeholder dialog opens from the keyboard with focus inside, and Escape returns focus to the button.
- **Header at 390px:**
  - The menu button is 44px, named "Open menu", with `aria-expanded=false` and `aria-haspopup=dialog`; the inline links and bar CTA are hidden.
  - Enter opens the "Menu" dialog with focus inside: 3 links, Start a Project and the theme switch. Focus stays trapped over 12 Tabs.
  - Escape closes it and returns focus to the menu button. Widening to 1024px closes it.
  - Choosing a link navigates and closes it, leaving no scroll lock or pointer-events lock.
- **NavigationLink:** the current link has `aria-current="page"` and an underline; others have neither at rest; heights are 44px inline and 48px or more for block.
- **ProjectCard:**
  - Each card has one link with an h3, stretched over the card, and its accessible name is the title.
  - Concept labels and placeholders render; the image card loads its image with alt text.
  - Keyboard focus draws a 2px solid outline around the whole card.
  - Text contrast on the scrim, assuming worst case 90% scrim over white: the title and caption clear 4.5:1 in both themes.
- **ServiceCard / ProcessCard:** only the linked service card has a link, named by its title; icons are `aria-hidden`. The process renders as an `<ol>` of six `<li>` in the approved order, with a decorative step number.
- **FormField:**
  - Every label targets its control; required fields show "(required)" and `aria-required`.
  - The error field has `aria-invalid` and describes itself with the error text.
  - Descriptions are linked on the Select and Textarea, and the Select trigger is a combobox named by its label.
  - Error text contrast clears 4.5:1.
- **CTAGroup:** stacked full-width at 390px, one row at 768px; `role="group"` with its name.
- **Footer:** the six links have the right hrefs, plus the theme switch and the home link.
- **Overflow:** none at 320, 390, 768, 1024 and 1440px, or at 200% text at 320, 390 and 1024px, in both themes.
- **Reduced motion:** the card image transition collapses.
- **Console:** no errors or warnings.
- **Regression after the `cn` fix:** components 69/69, themes 44/44 and layout 205/205 still pass.
- `/dev/patterns` is development-only (404, `noindex`, no title in production).

## Design-system showcase — EP-02 Step 5.9 (23 December 2026)
Local development only: `npm run dev`, then open http://localhost:3000/design-system.

### Production safety
- `src/app/design-system/page.tsx` calls `notFound()` when `NODE_ENV === "production"`, which is true for `next build` / `next start` and for Vercel deployments. The route then renders the 404 page with `robots: noindex`, and the page title is omitted.
- The production build was checked:
  - `/design-system` and every `/dev/*` page return 404 with noindex and no showcase markup.
  - No file in `.next/static` contains showcase text.
- The showcase helpers sit in `src/app/design-system/_components/`; the underscore keeps them out of routing.

### Structure
- **Chrome:** the live Header (with skip link) at the top, then a sticky "Design system" nav (Foundations, Atoms, Molecules, Organisms) with the ThemeSwitch, then main, then the live Footer.
- **Groups:** each group lists links to its subsections.
- **Scroll offset:** `html:has([data-sticky-chrome]) { scroll-padding-top: 7rem }` in globals.css keeps anchor jumps and keyboard focus clear of the sticky bar.
- **Foundations:**
  - Colour: 27 semantic tokens and 19 primitives, with values resolved live in the current theme.
  - Contrast: 22 pairs computed live, with WCAG targets.
  - Themes: setting, resolved and system state, plus "Reset to system".
  - Typography: declared clamp token and computed size at the current width.
  - Spacing: the 4px scale and the layout tokens.
  - Radii.
  - Layout grid: live overlay and readout.
  - Motion: a demo of each duration token with `ease-emphasized`.
- **Atoms:** Button (variants, sizes, icon sizes, and the default, disabled, loading, invalid and asChild states); Badge; Input, Textarea and Select (default, filled, invalid, disabled, read-only, small, disabled option); Label; ThemeSwitch; NavigationLink (inline and block, current and not); BrandLink; Separator.
- **Molecules:** FormField states; SectionHeading (stacked and split, with CTAGroup); CTAGroup (stacked and centred row); ProjectCard (concept, authorized, placeholder and image); ServiceCard (linked and plain); ProcessCard (ordered list).
- **Organisms:**
  - Header and Footer: notes on the live instances.
  - MobileNavigation: a standalone instance that works at every width.
  - Dialog: a sample.
  - Sheet: right and bottom samples.

Every component comes from `src/components` or `src/features`. Values are read from the loaded stylesheet (`getComputedStyle` and CSSOM), not copied into the page. All copy is labelled sample content; there are no confidential assets.

The earlier `/dev/theme`, `/dev/components`, `/dev/layout` and `/dev/patterns` pages are now superseded. They are kept until the owner approves removing them, and they share `ThemeStatus` and `PlaceholderAction` from `_components`.

### Verification (headless Chrome via the DevTools protocol, `next dev`, 23 December 2026): 133/133 checks
- **Theme:**
  - With no stored choice, the theme follows the OS setting, dark and light.
  - Space on the switch sets dark, stores `rn-theme` and updates every switch's `aria-checked`.
  - The choice survives a reload while the OS is light, and client-side navigation to /.
  - "Reset to system" returns to the OS theme.
- **Structure (both themes):**
  - One h1; headings never skip a level.
  - Navs are Main, Design system and Footer, each uniquely labelled.
  - One banner landmark, and no duplicate ids.
- **Live tokens and contrast (both themes):**
  - All 46 swatches resolve: background #0D0D0D or #F5F5F5, lime #CAFF02.
  - All 8 type specimens show a declared token and a computed size; the layout readout matches the breakpoint.
  - The contrast table's 22 pairs pass (the disabled pair is exempt), and a sample ratio matches an independent calculation.
  - A page-wide scan of about 600 rendered text elements found every one at 4.5:1 or more (3:1 for large text), compositing semi-transparent backgrounds.
- **Keyboard and focus (both themes):**
  - Tab passes through all 102 stops and wraps to the start.
  - Every stop shows a 2px or wider outline. Cards outline the whole card.
  - No focused element is off-screen, or hidden behind the sticky bar (fully, or partly when it could fit; WCAG 2.4.11).
  - Focus never enters a closed dialog.
  - Sticky-nav links scroll their heading into view below the bar.
- **Dialog, Sheet and Select (both themes):**
  - The dialog opens from the keyboard with focus inside. The page is hidden from assistive technology: only the dialog is exposed in the accessibility tree. Focus is trapped, and Escape returns it to the trigger.
  - Right and bottom sheets open on their side and return focus when closed.
  - The MobileNavigation demo opens at 1440px and stays open, with Projects, About and Contact.
  - Select opens with Enter, marks its disabled option, and selects with the arrow keys and Enter.
  - At 390px, the header menu opens and closes with focus returning to the menu button.
- **Responsive (both themes):**
  - No horizontal overflow at 320, 360, 390, 600, 767, 768, 900, 1023, 1024, 1200, 1440 and 1920px, or at 200% text at 320, 390, 768 and 1024px.
  - The grid, overlay and readout agree on 4, 8 or 12 columns.
  - The sticky bar stays at 104px or less on narrow screens.
- **Motion:**
  - Normally, the cinematic bar is still mid-transition after 250ms.
  - With reduced motion, it completes instantly. Button, card-image and switch transitions and the sheet entrance animation also collapse.
- **Console:** no errors or warnings.
- **Regression:** components 69/69, themes 44/44, layout 205/205, patterns 114/114.

## Component inventory
- Primitives: Button, Link, Input, Select, Textarea, Label, Checkbox, Icon, Badge, ThemeSwitch, Dialog, Accordion, visually hidden text.
- Shared: Header, MobileNav, Footer, SectionHeading, FormField, ProjectCard, ServiceCard, ProcessCard.
- Features: Hero, FeaturedProjects, ServicesOverview, FeaturedCaseStudyCarousel, DesignProgression, ProcessSection, FinalCTA, EnquiryModal, ResumeCTA, ProjectFilter, CaseStudyTemplate.
- Each interactive component supports normal, hover where appropriate, keyboard focus, active, disabled/loading/error/success where meaningful; screen-reader name, semantic markup and reduced motion.
- Ensure dialog traps focus while open, returns focus to trigger, is scrollable on mobile and confirms discarding incomplete values. Use accessible shadcn/ui foundations where helpful, custom style applied.

## Responsive requirements
Reference widths 1440, 768 and 390; test 320, 390, 768, 1024, 1440 and intermediate widths. On narrow screens stack the hero, project cards and process sections; no forced desktop widths. Carousel and comparison remain operable; provide full-stage fallback. Preserve reading order, focus visibility, legible contrast and touch targets. Respect theme preference and allow user switch.

## Content
Approved hero: “Designing digital experiences that work.” Supporting: “Design with purpose, built for impact.” Use first-person voice. Roles include UX/UI, Product, Graphic Design and developing frontend capabilities; no fabricated agency/team claims. CTA Start a Project plus Request My Résumé. Logo home link; footer Work points to /projects. No public resume download.
