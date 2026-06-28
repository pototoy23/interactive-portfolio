# Interactive Portfolio - CLAUDE.md

This is a personal interactive portfolio site. Full design guidance lives in `front-end-design.md` and `taste-skill.md`. This file is the operational summary Claude should follow when building or editing this project.

---

## Design Read (declared once, used throughout)

**"Reading this as: designer/developer portfolio for recruiters and collaborators, with a high-variance editorial / kinetic-type language, leaning toward native CSS + Motion + scroll-driven animation + custom typography. Dials: DESIGN_VARIANCE 8 / MOTION_INTENSITY 7 / VISUAL_DENSITY 3."**

Override the dials conversationally if the user asks. Do not silently revert to baseline.

---

## Stack

- **Framework:** Next.js with Server Components (RSC). Interactivity and motion live in isolated `'use client'` leaf components only.
- **Styling:** Tailwind v4. Use `@tailwindcss/postcss`, NOT the old `tailwindcss` PostCSS plugin.
- **Animation:** `motion/react` (`import { motion } from "motion/react"`). GSAP + ScrollTrigger for pinned/scrubbed scroll sequences. Never mix both in the same component.
- **Fonts:** `next/font` only. No `<link>` to Google Fonts in production.
- **Icons:** `@phosphor-icons/react` first. One family per project. No hand-rolled SVG icon paths.
- **State for motion:** `useMotionValue` / `useTransform` / `useScroll` for continuous pointer/scroll values. Never `useState` for these - it re-renders the tree on every frame and collapses on mobile.

---

## Typography

- **Display:** Avoid Inter and serif by default. Prefer `Geist Display`, `Cabinet Grotesk`, `Satoshi`, `PP Neue Montreal`, or similar characterful sans.
- **Serif is banned as default.** It is only acceptable when the brief explicitly names a serif, or the aesthetic is genuinely editorial/heritage/publication with a written justification. Specifically banned as defaults: Fraunces, Instrument_Serif.
- **Display scale default:** `text-4xl md:text-6xl tracking-tighter leading-none`.
- **Body:** `text-base leading-relaxed max-w-[65ch]`.
- **Italic descender clearance:** Any italic word containing `y g j p q` needs `leading-[1.1]` min and `pb-1` on the wrapper. Audit before shipping.
- **Mixed-family emphasis is banned.** If you want to stress a word in a headline, use italic or bold of the same font - not a serif drop-in.

---

## Color

- **Max 1 accent color. Saturation < 80%.**
- **No AI purple / blue glow gradients** unless the brief explicitly calls for them.
- **No warm beige/cream + brass/clay/oxblood** (the premium-consumer AI default). Use Cold Luxury, Forest, Cobalt + Cream, or monochrome + single pop instead.
- **One palette per project.** Do not mix warm and cool grays.
- **Color Consistency Lock:** once the accent is chosen, it is used identically in every section. No teal badge on a rose-accented page.
- **No pure `#000000` or `#ffffff`.** Use off-black (zinc-950) and off-white.

---

## Layout

- **Hero must fit in the initial viewport.** Headline ≤ 2 lines, subtext ≤ 20 words AND ≤ 4 lines, CTA visible without scroll.
- **Hero top padding cap: `pt-24` max at desktop.** More = layout bug.
- **Hero stack max 4 elements:** eyebrow OR brand strip (pick one or neither), headline, subtext, CTAs. No tagline below CTAs, no trust strip inside the hero.
- **`min-h-[100dvh]` for full-height sections.** Never `h-screen`.
- **Anti-center bias:** at DESIGN_VARIANCE 8, use Split Screen, Left-aligned / right-asset, or Asymmetric. Centered hero only for a manifesto/launch brief.
- **No 3-column equal feature cards.** Use 2-col zig-zag (capped at 2 in a row), asymmetric bento, scroll-pinned, or horizontal scroll.
- **Section layout repetition ban:** same layout family may appear at most once per page.
- **Max 1 horizontal marquee per page.**
- **Navigation on one line at desktop, height ≤ 80px.**
- **Shape consistency:** pick one corner-radius system (all-sharp, all-soft, or all-pill with documented rule) and apply it everywhere.
- **Bento: N items = N cells.** No empty cells. At least 2-3 cells with real visual variation (image, gradient, pattern) - no all-white-on-white text tiles.

---

## Motion

- **Every animation needs a one-sentence justification** (hierarchy, storytelling, feedback, or state transition). No animation for show.
- **`useReducedMotion()` is mandatory** for anything above MOTION_INTENSITY 3. Reduced motion collapses all animations to static/instant.
- **Animate only `transform` and `opacity`.** Never animate `top`, `left`, `width`, `height`.
- **`window.addEventListener('scroll')` is banned.** Use Motion `useScroll()`, GSAP ScrollTrigger, IntersectionObserver, or CSS scroll-driven animations.
- **For sticky-stack scroll patterns**, use the canonical skeleton in `taste-skill.md` Section 5.A (`start: "top top"`, `pin: true`, scale/opacity driven by next card's trigger).
- **For horizontal pan**, use Section 5.B canonical (`start: "top top"`, `pin: true`, `end: "+=${distance}"`, `scrub: 1`).
- **`useEffect` animations must have cleanup functions** (`return () => ctx.revert()`).

---

## Eyebrow Restraint

**Maximum 1 eyebrow per 3 sections.** Hero counts as 1. A 9-section page may have at most 3. Count `uppercase tracking` instances across all components before shipping - if count > ceil(sectionCount / 3), remove until it passes.

---

## AI Tells - Hard Bans

- **Em-dash (`—`) anywhere.** Zero. Not in headlines, not in body, not in quotes, not in attribution. Use a hyphen (`-`), a period, a comma, or restructure the sentence.
- **En-dash (`–`) as separator.** Date and number ranges use a hyphen.
- **Version labels in hero** (V0.6, BETA, EARLY ACCESS).
- **Section-number eyebrows** (`001 · Capabilities`, `00 / INDEX`).
- **Decorative dots** before nav items, list rows, or badges.
- **Decoration text strip at hero bottom** (`BRAND. MOTION. SPATIAL.`).
- **Div-based fake product screenshots.** Use real images, generated images, or a real component preview.
- **Scroll cues** (`↓ scroll`, `Scroll to explore`).
- **"Quietly in use at" / "Quietly trusted by"** social proof phrasing.
- **Generic content:** Jane Doe, John Smith, Acme Corp, Nexus, SmartFlow. Invent realistic names.
- **Filler verbs:** Elevate, Seamless, Unleash, Next-Gen, Revolutionize. Use concrete verbs.
- **Floating top-right sub-text** as a section header device.
- **Duplicate CTA intent:** only one label per intent per page ("Get in touch" and "Let's talk" cannot coexist).
- **Locale / time / weather strips** in nav or footer unless the brief is place-focused.
- **Fake-precise invented numbers** (`92%`, `4.1×`). Use real data or label as mock.

---

## Images

1. **Use an image-gen tool if available** - generate section-specific assets at correct aspect ratios.
2. **Otherwise:** `https://picsum.photos/seed/{descriptive-seed}/{w}/{h}` for photography placeholders.
3. **Last resort:** leave labeled placeholder slots and list them at the end of the response.

No pure-text minimalism. Even a restrained editorial page needs at least 2-3 real images.

---

## Accessibility & Performance

- **Button contrast:** every CTA passes WCAG AA (4.5:1 body, 3:1 for 18px+). No white-on-white.
- **CTA labels must fit on one line at desktop.** 3 words max for primary CTAs.
- **Form inputs, placeholders, focus rings, and labels** all pass WCAG AA against their section background.
- **Dark mode:** design for both modes from the start using Tailwind `dark:` variant. Test in both before finishing.
- **Page Theme Lock:** one theme for the whole page. Sections do not invert mid-page (one deliberate, full theme switch is allowed if the brief calls for it).
- **LCP < 2.5s:** hero image uses `next/image priority`. **INP < 200ms. CLS < 0.1.**
- **Grain/noise filters** only on `fixed position: pointer-events-none` pseudo-elements. Never on scrolling containers.

---

## Writing & Copy

- Re-read every visible string before shipping. Flag and rewrite anything grammatically broken, AI-hallucinated, or fake-cute.
- Active voice. Controls say exactly what they do: "Save changes" not "Submit."
- One copy register per page. No mixing of mono-technical, editorial prose, and marketing punch.
- Quotes ≤ 3 lines. Attribution: name + role + optional company. No em-dash before the name.
- Real typographic quotes (`"` `"`) or none. Not straight ASCII.

---

## Pre-Ship Checklist

Before declaring any UI task complete, confirm:

- [ ] Zero em-dashes on the page (grep for `—` and `–` as separators)
- [ ] Eyebrow count ≤ ceil(sectionCount / 3)
- [ ] Hero fits viewport, ≤ 4 text elements, subtext ≤ 20 words
- [ ] One accent color used identically throughout
- [ ] One corner-radius system applied consistently
- [ ] Every CTA passes contrast check and fits one line at desktop
- [ ] No duplicate CTA intent
- [ ] Navigation on one line at desktop, ≤ 80px tall
- [ ] Dark mode tokens defined and tested in both modes
- [ ] `min-h-[100dvh]` used (not `h-screen`)
- [ ] `useReducedMotion()` wrapped on all animations above MOTION_INTENSITY 3
- [ ] `useEffect` animation cleanups present
- [ ] No `window.addEventListener('scroll')`
- [ ] No hand-rolled SVG icon paths
- [ ] No div-based fake screenshots
- [ ] Copy self-audit passed (no AI tells, no broken grammar, no filler verbs)
