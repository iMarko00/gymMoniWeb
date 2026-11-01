# Handoff: GymMoni website (homepage)

## Overview
Homepage for **GymMoni** — Monika, a certified fitness coach in Vienna (personal training, online coaching, classes & Afroletics). German-language, responsive (desktop + mobile). Built from the concept doc in `reference/GymMoni_Website_Konzept.docx` (sections 1–12 — the doc is the source of truth for copy, structure, colors and open decisions).

## About the design files
`GymMoni Website.dc.html` is a **design reference built in HTML**, not production code. Recreate it in the target stack (Astro / Next.js / WordPress theme etc.) using that environment's patterns. If no codebase exists, a static site generator is the natural fit.

Prototype format notes:
- Markup lives between `<x-dc>` … `</x-dc>`. `{{ name }}` holes are filled by `renderVals()` in the `class Component` at the bottom of the file — **all list data (offers, steps, FAQ) and all responsive values live there.**
- Responsive values are written `m ? <mobile> : <desktop>`. In production these become CSS media queries / `clamp()`, not JS.
- The `layout` prop (Auto/Desktop/Mobile) and `stickyCta` prop are preview switches only.
- `<image-slot>` elements are drag-and-drop placeholders — replace with `<img>` / picture elements. `image-slot.js` is prototype-only, don't ship it.

## Fidelity
High fidelity for layout, color, type and spacing. Copy is taken from the concept doc. Fonts are a proposal — the doc says final fonts are decided before programming.

## Design tokens
| Token | Value | Use |
|---|---|---|
| cream | `#F4EEE7` | Page background |
| sand | `#D9CBBE` | Image frames, hero photo box, divider lines |
| sand-light | `#E8DFD5` | Steps panel, alternate card tint |
| taupe | `#A99788` | Decorative accents, italic "Your way.", outlines |
| taupe-text | `#7d6a5c` | Small labels/eyebrows (contrast-safe on cream) |
| body-muted | `#6b574b` | Secondary paragraph text |
| espresso | `#4A382E` | Headlines, body text, primary buttons, CTA band |
| white | `#FFFFFF` | Cards, benefit panel |

Type:
- Headlines: **Cormorant Garamond** 500 (italic 500 for accents), mostly uppercase. h1 84px desktop → scales `clamp(50px, 6.2vw, 84px)`; 46px mobile. h2 50px / 34px.
- Body/UI: **Jost** 400/500/600. Body 17–18px desktop, 16px mobile. Eyebrows 12px / 600 / letter-spacing 0.3em / uppercase. Buttons 14px / 600 / 0.08em / uppercase.

Shape: containers & image frames `border-radius: 28px` (inner images 20px), buttons 14px, pills 999px. Lines 1px `#D9CBBE`.
Icons: Lucide-style line icons, stroke 1.6, espresso (target, activity, user, music).

## Breakpoints
- **< 820px — mobile:** single column; hero order = photo, claim, buttons stacked full-width; sticky bottom "Jetzt anfragen" button; hamburger menu.
- **820–1120px:** two-column layout, but nav collapses to hamburger. Hero text column wider (1.25fr / 0.75fr), photo box 520px tall.
- **≥ 1120px — desktop:** full nav, hero 1.05fr / 0.95fr, photo box 640px.
- Content max-width 1240px, gutter 40px desktop / 20px mobile, section top spacing 110px / 56px.

## Sections (top to bottom)
1. **Header** (sticky, cream, bottom border): "GM / GYMMONI" wordmark → replace with final logo file (see assets). Nav: Über mich · Personal Training · Online Coaching · Classes & Afroletics · FAQ · [Kontakt / Buchen button]. Mobile: 44px menu button → dropdown list + full-width button.
2. **Hero:** eyebrow "Movement · Mindset · Music", h1 "Stronger body. / Stronger mind. / *Your way.*", lead text, two buttons (primary "Kennenlerngespräch anfragen", outline "Angebote entdecken"). Right: sand rounded box, cutout portrait bottom-aligned at 96% box height, italic "1% better every day" top-left. Per doc, "Kostenlos" only if the call is actually free.
3. **Angebote — "Finde dein Training":** 3 white cards (image 300px / 260px mobile, title, serif claim, body, "Mehr erfahren →"). Personal Training (Foto 03), Online Coaching (Foto 04), Classes & Afroletics (Foto 05). Links should go to the individual offer pages (doc §6).
4. **Dein Vorteil:** white panel, headline left, 2×2 benefits with icons (from doc "Warum bei mir trainieren?").
5. **Über mich:** Foto 02 in 10px sand frame (600px / 420px tall), "Hi, ich bin Monika", two paragraphs, qualification pills, "Meine Story lesen" button → Über-mich page.
6. **So arbeiten wir zusammen:** steps panel 01–04 (sand-light) + Foto 07 slot.
7. **Stimmen aus dem Coaching:** 3 dashed placeholder cards. **Only real, approved testimonials** (doc: no invented reviews). Hide the section until they exist.
8. **FAQ:** accordion, one item open at a time, 6 questions from doc §8. Use `<details>` or an accessible button + `aria-expanded`.
9. **CTA band (#kontakt):** espresso panel, "Ready to get 1% better?", button "Jetzt Kennenlerngespräch anfragen" → contact form / booking.
10. **Footer:** Instagram, TikTok, E-Mail, Impressum, Datenschutz, Cookie-Einstellungen.

## Not built yet / to decide (doc §7, §10)
- Contact/booking form and booking flow (form.id for PT, payment provider for classes/online coaching).
- Subpages: Über mich, Personal Training, Online Coaching, Classes & Afroletics (with course calendar), Preise, FAQ, Kontakt, optional Wassertests.
- Prices, packages, course times, domain, contact email.
- All footer/secondary links are placeholders (`#top`).
- Impressum / Datenschutz / cookie banner (Austrian legal requirements).
- SEO: "Personal Training Wien", "Online Fitness Coaching", "Afroletics Wien" in headings and titles.

## Assets
- `assets/foto-01-hero-cutout.png` — hero portrait, transparent background, 853×1518. Compress + generate WebP/AVIF.
- `assets/foto-02-ueber-mich.png` — about-section photo, 335×597 (low resolution — replace with original file).
- `assets/logo-reference.png` — logo mockup on textured paper (reference only; final transparent/vector logo still needed, GM monogram as favicon).
- Missing photos: 03, 04, 05, 07 (see doc §9 photo list). Optional muted hero video (VIDEO 01).

## Files
- `GymMoni Website.dc.html` — the design prototype
- `image-slot.js` — prototype-only placeholder component
- `assets/` — photos and logo reference
- `reference/GymMoni_Website_Konzept.docx` — the full concept document
