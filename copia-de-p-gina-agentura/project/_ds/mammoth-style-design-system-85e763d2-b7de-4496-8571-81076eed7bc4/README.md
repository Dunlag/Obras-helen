# MAMMOTH STYLE — Design System

> **Bold Brutalist Editorial** design system for landing pages.
> Oversized display typography, electric yellow `#FFE000`, black borders, duotone hover effects, spray-cloud section headers, and a massive footer wordmark.

---

## 1. What this is

Mammoth Style is a **single-surface design system** for building bold, brutalist, editorial **landing pages**. It is inspired by and modeled on [mammothmurals.com](https://mammothmurals.com) — a hand-painted mural & signage agency whose site treats typography as architecture: a heading can fill 100% of the viewport, and the text *is* the design.

There is **one product surface**: a long-scroll marketing **landing page** composed of stacked full-bleed sections (hero → marquee → work → services → testimonials → about → FAQ → CTA → footer), each separated by a 4px solid black border with **zero margin gaps**. There is no app, no docs site, no mobile product — the system exists to reproduce this one bold editorial page style on new projects (any industry, any brand name plugged into the wordmark).

The aesthetic rests on **three principles**:
1. **Typography as architecture** — letters structure the page, they don't decorate it.
2. **Brutal contrast** — black on electric yellow, cream on black. No intermediate grays, no subtlety.
3. **Visible craft** — every section feels hand-painted: the spray halo behind OUR WORK, the *Never Go Extinct* graffiti, the yellow duotone images on hover. The digital imitates the physical.

## 2. Sources provided

This system was reverse-engineered from a reference package (mounted read-only at `files123/`):

| File | What it is |
|---|---|
| `files123/DESIGN.md` | The canonical design-system reference (philosophy, palette, type, components, section-by-section layout, effects, onboarding Qs, QA checklist). Originally written partly in Spanish. |
| `files123/tokens.md` | CSS variables: colors, type scale, navbar/button/grid CSS, responsive breakpoints. |
| `files123/sections.md` | Copy-paste HTML+CSS patterns for every section (hero, marquee, OUR WORK spray, work card, service item, about, FAQ, footer) + the full GSAP script. |
| `files123/SKILL.md` | The original agent-skill prompt (workflow, onboarding, implementation rules). |
| `files123/mammoth.html` | **The full reference build** — a complete, self-contained 2,400-line landing page. The source of truth for this system. |
| `files123/mammoth-style.skill` | A bundled copy of the skill (not unpacked here; same content as the `.md` files). |

> Reference site: https://mammothmurals.com — attach screenshots of it alongside this system to reproduce the look on new projects.

## 3. Content fundamentals

**Voice & tone.** Bold, confident, declarative, agency-grade. Short punchy claims, never hedged. Sells outcomes ("foot traffic," "business results," "impossible to ignore"), not features. Slightly swaggering but never silly. The reference example: hero H1 *"MURALS THAT MAKE YOUR BUSINESS IMPOSSIBLE TO IGNORE."*

**Person.** Speaks as **"we"** (the agency / brand) to **"you"** (the client). E.g. *"We paint bold, hand-crafted walls…"* / *"Here's how we help you transform empty walls…"* / *"Don't let blank walls waste potential."* Direct address, imperative where it adds drive.

**Casing.**
- Display headings (hero, section titles, wordmark, footer nav): **ALL CAPS**, set in Bebas Neue. This is the dominant casing signature.
- Eyebrows, nav links, button text, tags, badges: **UPPERCASE** with wide letter-spacing (`0.1–0.18em`), Barlow Condensed.
- Body paragraphs and FAQ answers: **Sentence case**, Barlow.
- Section paragraph overlays and headlines (about): sentence case, Barlow Condensed 800.

**Line breaks.** Manual `<br>` everywhere in headings and key paragraphs — the designer controls exactly where lines break. `hyphens: none` always; words never split.

**Microcopy patterns.**
- CTAs are short imperatives: *"Book a Discovery Call," "See Our Work," "Start Your Project," "Chat With Us," "Learn About Our Services."*
- Eyebrows are conversational lead-ins: *"Here's how we help you," "Got questions?," "Why work with us."*
- Stats are blunt and bragging: *"25+ Years turning clients' walls into landmarks."*
- Numbered services use `01. / 02. / 03.` with a trailing period.
- FAQ uses an `OPEN` badge and `(6)`-style superscript counts (`VIEW ALL WORK (6)`).
- Kicker arrows: `↘ Let's Paint Something`.

**Emoji.** Used sparingly **as placeholder iconography only** (🎨 🖌️ 🏙️ 👻 🔤 in work cards, service rows, showreel, avatar). In a real production build these are swapped for real photography/illustration. Emoji are *not* a brand voice element — they're stand-ins. See §6 Iconography.

**Vibe.** Street-art / mural-shop energy translated to the web: loud, tactile, proud of its craft. Think spray cans, brick walls, and a giant wordmark painted across a wall.

## 4. Visual foundations

**Color.** A strict, high-contrast palette. Electric yellow `#FFE000` and black `#0D0D0D` are the only two that coexist in the hero and footer. Cream `#F5F0E8` is the neutral section background (work, testimonials, FAQ, footer). Blue `#3B7DDD` backs the services section as a secondary accent. Red `#E8271A` appears *only* as the bottom-up wipe fill on primary-button hover. **Rule: never more than two background colors in one section.** No gradients as brand color — gradients appear only inside image *placeholders* standing in for real photos.

**Type.** Three families, strict roles: **Bebas Neue** (all display — massive headings, the footer wordmark, the navbar logo), **Barlow Condensed** (all UI — subheads, nav links, labels, CTA text, badges), **Barlow** (body paragraphs and long descriptions). Display line-height `0.78–0.90`, body `1.35–1.65`, `letter-spacing: -0.01em` on big caps to compact them. Headings can be set at `49vw` to literally fill the viewport width and overflow vertically (the container clips them).

**Spacing & layout.** Sections are **full-bleed and edge-to-edge**; they are separated by `border-bottom: 4px solid black`, **never** by margin or gaps. Grids use `gap: 0` — borders do the separating (work grid 3×2, testimonials 2×2, footer info 3-col). Section padding is `clamp(2.5rem, 5vw, 5rem)` vertical / `clamp(1.5rem, 4vw, 4rem)` horizontal. One asymmetric layout: the About grid is `55% / 1fr` with `align-items: end`.

**Backgrounds.** Flat solid color blocks (yellow / cream / blue / black). No textures, no photographic backgrounds behind text. The CTA banner adds a subtle 45° repeating-linear-gradient pinstripe at 3% yellow opacity over black. Imagery is full-width photography (the hero mural) or contained cards — warm, saturated, street-photography energy; cards get a slight `grayscale(0.2)` at rest that the yellow duotone overrides on hover.

**Borders.** The defining motif. `2px solid black` for hairlines/dividers/card edges; `4px solid black` for section separators. Buttons, nav links, FAQ icons, badges, avatars — almost everything boxed gets a black border. **No border-radius anywhere** except deliberately circular elements (custom cursor dot, testimonial avatar circle, the round "O" in COMING SOON). Brutalist = hard square corners.

**Corner radii.** Effectively `0` system-wide. Exceptions are intentional circles (`border-radius: 50%`) and a couple of `2px` rounds on tiny avatar chips inside buttons.

**Shadows.** Almost none — this is a flat, border-driven system, not a shadow-driven one. The only shadow usage is the **graffiti glow** on the footer: `text-shadow` with yellow halos (`0 0 20px rgba(255,224,0,.6)`, `0 0 50px rgba(255,224,0,.25)`) plus a hard `2px 2px 0 rgba(0,0,0,.2)` offset, combined with `-webkit-text-stroke` for the spray-paint stroke. Card captions use a `linear-gradient(transparent, rgba(0,0,0,.8))` scrim, not a box-shadow.

**Transparency & blur.** Used for two signature effects: (1) the **OUR WORK spray cloud** — two layered cream `radial-gradient` pseudo-elements with `filter: blur(1.5px)` and `blur(8px)` floating over the massive heading so a paragraph reads through the haze; (2) the **duotone hover** — a yellow overlay at `mix-blend-mode: multiply` fading `opacity 0→1`. Card caption scrims use rgba black. No frosted-glass / backdrop-blur UI.

**Hover states.**
- Nav links, secondary buttons, footer nav: **direct color inversion** — transparent→black bg, black→white/cream text, in `0.18s ease`. Fast, hard, no easing flourish.
- Primary button: **red wipe** rising from the bottom (`translateY(100%)→0`) in `0.3s` snap-ease, text stays white.
- Service rows: **black wipe** sweeping in from the left (`translateX(-100%)→0`); number + name flip to yellow.
- Work cards: yellow **duotone** fades in (multiply), image `scale(1.05) rotate(1deg)`, caption **slides up** from below.
- Arrow buttons: invert to black/yellow + nudge `translateX(3px)`.
- Marquee: hovering the strip **accelerates** the scroll (`animation-duration 20s→8s`).

**Press states.** Not explicitly defined beyond hover — the system relies on hard hover inversions. Links dim to `opacity: 0.5` in the footer info columns.

**Animation.** GSAP + ScrollTrigger. Easing is `power2/power3.out` for entrances and a custom `cubic-bezier(0.25,0.46,0.45,0.94)` snap for wipes. Patterns: hero entrance (title/showreel/sub/buttons staggered up + fade), `.reveal-up` scroll reveals (`y:50, opacity:0 → in at top 85%`), `.reveal-stagger` grids (children stagger 0.1s), footer wordmark parallax scrub, navbar **hide-on-scroll-down / reveal-on-scroll-up** past 200px. A continuous CSS marquee. **All animation is wrapped in a `prefers-reduced-motion` check** and disabled when requested.

**Custom cursor.** A 12px yellow dot (`mix-blend-mode: multiply`) that scales to 48px over links/cards. Body cursor is `crosshair`. Disabled under reduced-motion and on ≤768px.

**Cards.** Flat, square, border-defined. Work cards: `aspect-ratio: 4/5`, black borders as grid lines, no radius, no shadow — the image fills, caption scrim slides up on hover. Testimonial cards: cream, 2px black grid borders, big yellow Bebas opening quote `"`, star row, avatar circle. No elevation, no rounding.

**Responsive.** Nav hides on ≤768px; hero showreel hides ≤480px; work grid 3→2→1 col; testimonials/footer-info/about collapse to single column; display sizes shrink via their `clamp()` floors.

## 5. Components

Documented in detail in `files123/sections.md` and rebuilt as JSX in `ui_kits/landing/`. Core set:
- **Navbar** — yellow bar, black logo box, bordered center nav links, black avatar CTA. Hide/reveal on scroll.
- **Hero** — yellow, 180px H1, 32px sub, showreel "COMING SOON" card, full-width mural photo.
- **Marquee strip** — black/yellow continuous scroll, hover-accelerates.
- **OUR WORK header** — `49vw` heading with the spray-cloud halo and a paragraph reading through it.
- **Work card** — duotone yellow hover + sliding caption.
- **Service item** — left-to-right black wipe, text turns yellow.
- **Testimonial card** — cream, star row, big quote glyph.
- **About** — `55%/1fr` asymmetric grid.
- **FAQ** — accordion with `OPEN` badge and a `+`→`×` (45° rotate) icon.
- **CTA banner** — black with pinstripe, yellow wipe button.
- **Footer** — bordered nav, 3-col info, `49vw` MAMMOTH/MURALS wordmark, *Never Go Extinct* graffiti overlay.
- **Buttons** — primary (black, red wipe) and secondary (bordered, invert).

## 6. Iconography

Mammoth Style is **deliberately icon-light** — it leans on typography, borders, and unicode glyphs rather than an icon library. There is **no icon font, no SVG icon set, no PNG sprite** in the source.

What's actually used:
- **Unicode glyphs as icons:** stars `★★★★★` (testimonial ratings), arrows `←` `→` `→→→` `↘` (nav arrows, CTA kickers, links), and `+` (FAQ toggle, which rotates 45° to read as `×` when open). The big quote mark `"` in Bebas Neue is a recurring decorative glyph.
- **One inline SVG:** a single hand-drawn arrow in the CTA button (`<path d="M4 10h12M12 6l4 4-4 4">`, 2px round stroke) — copied into the UI kit as-is.
- **Emoji as image placeholders:** 🎨 🖌️ 🏙️ 🌿 🍜 🔴 👻 🔤 👤 fill work cards, service thumbnails, the showreel grid, and avatar chips **only as stand-ins** for real photography. They carry no brand meaning and should be replaced with real images in production. The reference build always comments `<!-- Sustituir por <img …> -->` next to them.
- **No logo image.** The brand mark is **typographic** — the navbar logo is the words "MAMMOTH MURALS" in a black box (Barlow Condensed 900), and the footer wordmark is "MAMMOTH / MURALS" set in Bebas Neue at `49vw`. There is no SVG/PNG logo file to copy; the logo *is* type. See `assets/wordmark.html` and `assets/logo-box.html` for typographic recreations.

**If you need icons on a new project:** match the brutalist register — prefer unicode glyphs or a heavy/bold stroke set. If you must add a library, use a thick, square, no-rounded-join set and box it in a `2px solid black` container to stay on-style. Avoid thin/rounded icon families.

## 7. Index / manifest

Root files:
- **`README.md`** — this file. Context, content & visual foundations, iconography, manifest.
- **`colors_and_type.css`** — all CSS variables (colors, semantic roles, type scale, borders, spacing, motion) + ready-to-use semantic type classes.
- **`SKILL.md`** — Agent-Skill front-matter wrapper so this system can be used in Claude Code (Anthropic Agent Skills compatible).

Folders:
- **`assets/`** — typographic logo/wordmark recreations (`wordmark.html`, `logo-box.html`) + notes. No raster/SVG brand assets exist in the source.
- **`preview/`** — design-system spec cards (colors, type, borders, components, effects) shown in the Design System tab.
- **`ui_kits/landing/`** — the one product surface rebuilt as a modular, interactive React/JSX UI kit. See its own `README.md`. `index.html` is the assembled landing page.
- **`files123/`** *(read-only mount, not part of the deliverable)* — the original reference package.

No slide template was provided, so there is no `slides/` folder.

## 8. Caveats

- **Fonts are CDN Google Fonts** (Bebas Neue, Barlow Condensed, Barlow) — all three exist on Google Fonts, so no substitution was needed and no local font files were copied. If you need offline/self-hosted fonts, download them from Google Fonts and drop them in a `fonts/` folder.
- **No real imagery** ships with this system — the source uses CSS-gradient and emoji placeholders. Supply real mural/brand photography for production.
- **Spanish in the source** — the original `DESIGN.md`/`sections.md` comments are partly Spanish; all guidance here is normalized to English.
