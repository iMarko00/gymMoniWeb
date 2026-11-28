# GymMoni Style Lab: Direction Briefs

Four design directions, each built twice (Impeccable and Taste). **Content is identical across
all 8 versions** (`src/app/style-lab/content.ts`). Only design differs.

Shared for every direction:
- Conversion goal: book an intro call. Primary CTA "Kennenlerngespräch anfragen" in the hero
  and again at the end of the page.
- Intent: Movement · Mindset · Music. "Stronger body. Stronger mind. Your way." The page should
  feel like serious, crafted coaching: confident, energetic, human. Avoid gym-bro hype and
  generic wellness.
- Guardrails: one monumental hero image; art-directed imagery; type only at the extremes
  (monumental or small and precise); palette = 1 ground + 1 ink + 1 accent; 390 / 768 / 1440;
  WCAG AA; full keyboard use; `prefers-reduced-motion`.
- Never: purple gradients, glossy 3D blobs, untextured stock photography, rounded-everything,
  icon-grid feature rows, Inter or system-UI defaults, evenly spread colourful palettes, fake
  testimonials, invented numbers.
- Images: none generated. Every slot is a flat CSS stand-in in the direction's palette,
  sized to final aspect ratio. Slots are listed in `src/app/IMAGE_SLOTS.md`.

Inspo note: the GymMoni moodboard has no pins yet, so references come from the library's
matching style groups (`search_entries` + `get_entry` with image).

---

## 1 · Compressed Editorial Type (v1)

**Feel:** sports-magazine feature on a coach. Big ultra-condensed poster type with an
editor's discipline. Quiet confidence from scale and restraint, with no added decoration.

**Palette**
| Role | Name | Hex | Use |
|---|---|---|---|
| Ground | Studio Paper | `#F1F0EC` | page, most sections |
| Ink | Gym Charcoal | `#151515` | type, rules, the one inverted section (CTA) |
| Accent | Signal Vermilion | `#D93A1C` | one word in the headline, issue numbers, CTA hover; large type or fills only, never small text on paper |

Hero photo is black-and-white, so the accent is the only colour on the page.

**Type**
- Display: ultra-condensed grotesque, all caps, weight 700–900, leading 0.82–0.9, tracking
  slightly negative. Hero headline 18–24vw on mobile, up to ~15rem on desktop. Candidates:
  Big Shoulders Display, Antonio, Six Caps (not Oswald, not Bebas Neue).
- Labels: monospace, 11–13px, uppercase, tracked +0.08em, for issue / section numbering
  ("Nº 02 — Angebote"), captions, and meta.
- Body: one compact grotesk at 15–17px, used sparingly.

**Layout / grid:** strict 12-column grid with visible hairline rules (1px ink at ~20%).
Sections open with a numbered mono kicker and a rule. Offers are a numbered list of
three rows split by rules, not a card grid. Benefits are a 2×2 typographic block with
numbers and no icons. FAQ is a rule-separated accordion.

**Hero placement:** a B/W portrait fills the right ~45% of the viewport at full hero
height. The headline spans the full width and runs over the portrait's left edge as
knockout type (paper-coloured letters, or `mix-blend-mode` difference over the photo). Mono
caption sits under the photo. CTA bottom-left. Mobile: portrait full-width 4:5 under the
nav, headline overlapping its lower edge.

**Imagery:** high-contrast B/W, film grain, tight editorial crops of body parts and
movement. Offer and About slots are B/W too.

**Texture:** faint paper grain over the ground (SVG noise at ≤6% opacity). No other
decoration.

**Motion:** minimal and typographic. Headline lines rise in with a stagger (≤600ms,
ease-out), rules draw in on scroll, and a mono ticker moves slowly. Reduced motion: everything
is static and visible on load.

**Vocabulary:** condensed grotesque, knockout type, tight leading, modular grid, hairline
rule, negative space, tight editorial crop, issue numbering.

**Inspo:** Compressed Sport Mono `01M6MF3AXE3WGFWM8NVH26VR41` (main: knockout over a studio
photo, hairline lists) · Acid Compression `01M6MF4RTSCRDSD4DH9GWHEEXP` (headline
spanning the figure, B/W section photos) · Grainy Condensed Poster `01M6MFB51MCJG71KCZWRCN0TTT`
(paper grain, crushed poster word).

---

## 2 · Motion Blur Sport (v2)

**Feel:** the moment of effort in a dark gym at night. Speed, heat, and drive, with the
copy kept calm and precise so it reads as coaching rather than an energy-drink ad.

**Palette**
| Role | Name | Hex | Use |
|---|---|---|---|
| Ground | Ember Charcoal | `#0F0C0A` | page; the whole site is dark |
| Ink | Ash White | `#F3EFE9` | type |
| Accent | Ember Orange | `#FF5A1F` | CTA fill (ink-dark text on it), speed streaks, active states, step numbers |

Warm photo grading (amber and umber) lives in the imagery only, not in the UI palette.

**Type**
- Display: heavy italic or slanted condensed sans, all caps, weight 800–900, leading ~0.88.
  Hero headline sits at a slant (−6° to −8° skew or true italic). Candidates: Archivo
  (wdth 62, italic 900), Barlow Condensed Black Italic, Saira Extra Condensed Black.
- Labels: small mono or tight sans caps, 11–13px, tracked, e.g. "01 / KRAFT", "TEMPO 3-1-1".
- Body: one neutral grotesk at 15–17px in ash white at ~75% for secondary copy.

**Layout / grid:** diagonal composition. Section edges are cut on a slant
(`clip-path` polygons at a consistent angle, ~6°). Content leans along the diagonal: offers
are stacked on staggered offsets, steps run as a horizontal "track" with speed lines
between them. Asymmetric with a lot of dark negative space.

**Hero placement:** full-bleed dark hero. The future photo shows Monika mid-sprint or mid-jump
with motion blur trailing left to right. The slanted headline sits on the darkest area at
left, the CTA is bottom-left, and secondary copy is under the headline. A dark gradient scrim
on the left third keeps text readable over the photo.

**Imagery:** slow-shutter panning shots, warm rim light, near-black backgrounds, grain.
Stand-in: charcoal with a soft horizontal ember smear in CSS gradients (no blob shapes).

**Texture:** film grain over everything (SVG noise), thin horizontal speed lines as
dividers.

**Motion:** the most motion of the four directions. Scroll-driven parallax on the hero
image, the headline slides in on the diagonal, speed lines draw across on scroll, and the
CTA has a forward-nudge hover. All of it is transform/opacity only. Reduced motion: no
parallax and no slide, plain fades at most.

**Vocabulary:** motion blur, panning shot, chiaroscuro, rim light, scrim, full-bleed,
speed lines, diagonal cut, slanted display type.

**Inspo:** Smeared Ember Grit `01M6MFJ1MAXJV5SCG333VA6WF8` (main: full-bleed blurred hero,
condensed caps over the darkest area) · Ember Motion Blur `01M6MFBR69H3WGHMAVRNZKTE6K`
(silhouette smear, ember-to-black) · Kinetic Smear `01M6MFDCYE2Q1ZG6S6VRRX9PHH` (panning
blur, scrim under text).

---

## 3 · Stippled Technical Sport (v3)

**Feel:** a training-science data sheet drawn by hand. Calm, exact, and smart, showing that
she understands how the body works. This is the quietest direction and should feel the most
"expert".

**Palette**
| Role | Name | Hex | Use |
|---|---|---|---|
| Ground | Bone Paper | `#EEEAE1` | page; the hero illustration's paper matches it exactly |
| Ink | Graphite | `#17191B` | type, stipple, rules, annotation lines |
| Accent | Lab Cobalt | `#1F3FD6` | annotations, joint-angle arcs, coordinates, CTA fill (paper text) |

**Type**
- Display: a precise grotesk at large size and medium weight (500–600), not condensed, tight
  tracking. Candidates: Schibsted Grotesk, Hanken Grotesk, Geist (not Inter).
- Labels: monospace, 10–12px, uppercase, used heavily: coordinates ("48.2082° N /
  16.3738° E"), callouts ("KNIEWINKEL 92°", "SET 3 × 8"), figure numbers ("FIG. 01").
  Candidates: JetBrains Mono, IBM Plex Mono, Geist Mono.
- Body: the grotesk at 15–16px.

**Layout / grid:** a data-sheet layout with a visible baseline or column grid (hairlines, crop
marks at section corners, figure numbering). Offers read as spec sheets: title, a
three-line mono spec table (Format / Ort / Fokus), and the claim. Benefits are a
numbered table, not icons. Steps run as a protocol with timestamps or phases (01 → 04)
on a single hairline axis. FAQ is a numbered table of Q/A rows.

**Hero placement:** an isolated stippled illustration sits centre-right on the paper ground.
It is surrounded by mono callout labels with leader lines and cobalt annotations: joint-angle
arcs, a bar-path line, rep/set notes. The headline is left-aligned with a coordinates label.
The illustration's ground must be the same Bone Paper so it sits seamlessly. Stand-in: a paper
field with a CSS dot-pattern silhouette zone. The callouts are real HTML/SVG, positioned so
they stay when the image lands.

**Imagery:** stipple and dot-shaded ink illustrations, anatomical annotation, no photography.
Offer and About slots are stippled vignettes.

**Texture:** fine dot grid on the ground (very low contrast), crop marks, hairlines.

**Motion:** calm and diagrammatic. Annotation lines draw in with SVG stroke-dashoffset,
labels type or fade in sequence, and numbers tick once on entry. Reduced motion: all lines are
drawn and all labels visible from the start.

**Vocabulary:** stippling, dot shading, leader line, callout, joint angle, bar path,
hairline rule, crop marks, tracked mono, data sheet, figure numbering.

**Inspo:** Grain Chrome Orbit `01M6MF5BPJHCA0MA1VFYGJSY4Z` (main: stipple grain, thin
orbital geometry, tracked labels) · Frosted Specimen `01M6MFC26XF3MSJB29Q54PFN21` (bone
paper, hairline rules, tiny mono labels, cobalt accent). This style group has only one entry,
so I added the clinical grid reference.

---

## 4 · Halftone Sticker Pop (v4)

**Feel:** a gig poster for a workout. The music and Afroletics energy shows here: playful,
loud, and joyful, but every word stays legible and the CTA is the clearest thing on the page.

**Palette**
| Role | Name | Hex | Use |
|---|---|---|---|
| Ground | Lemon Flare | `#F2E83A` | page |
| Ink | Halftone Ink | `#141414` | type, halftone dots, offset shadows |
| Accent | Pop Blue | `#2360D2` | stickers, badges, CTA fill (white text), one section ground |

White is the sticker material (die-cut outlines), not a fourth colour.

**Type**
- Display: chunky, heavy display sans, weight 900, slightly rounded terminals are allowed
  but the face must not be bubbly. Words can be set at a rotation (−4° to 6°). Candidates: Rubik
  Mono One, Archivo Black, Dela Gothic One, Bowlby One.
- Labels: bold small caps or mono on sticker badges, 11–13px.
- Body: a sturdy grotesk at 16–17px for legibility on the loud ground.

**Layout / grid:** collage over a simple column grid. Content blocks are die-cut "stickers":
hard white outline (4–6px), a hard offset shadow in ink (6px 6px 0, no blur), and a slight
rotation. Badges and stamps are rotated circles or starbursts. Corners are square or
die-cut, never soft rounded cards. Offers are three stickers at different rotations,
benefits are a stack of rotated labels, and steps are numbered stamps.

**Hero placement:** Monika as a halftone cut-out sticker with a white die-cut border,
rotated slightly (~−4°), centre-left over a halftone dot field, overlapping the headline.
Smaller sticker badges ("1% better every day", "Movement · Mindset · Music") are scattered
around her. Stand-in: an ink halftone (CSS radial-gradient dots) in a die-cut silhouette
shape with a white outline and offset shadow.

**Imagery:** high-contrast B/W halftone cut-outs printed as stickers. Ground textures are
coarse halftone dot fields and hatched lines.

**Texture:** halftone dot screens, hatching, slight paper grain. Stickers have a crisp
edge.

**Motion:** bouncy but short. Stickers "slap" on with a scale and rotation spring on entry,
badges wobble on hover, and a marquee ticker shows "Movement · Mindset · Music". Reduced
motion: stickers are placed statically, there is no wobble, and the marquee is static.

**Vocabulary:** halftone, die-cut sticker, offset shadow, starburst, stamp, collage,
dot screen, hatched lines, slanted display type, ticker.

**Inspo:** Crimson Halftone Collage `01M6MFAHSY2ZEQZ54S4CN7HV6Q` (main: coarse halftone
cut-out, starburst, hatched textures) · Scrapbook Shout `01M6MFASS58A09N7NGJPS68M6M`
(hard-edged cut-out over a flat field, shouty headline) · Dithered Sticker Sky
`01M6MF91VXSBX46BQ2T6S7QT7B` (scattered stickers, slanted headline, halftone over photo).
