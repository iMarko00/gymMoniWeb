# Image slots · Taste engine

Every slot is an element with `data-slot`, `role="img"` and the `aria-label` from `CONTENT`.
Each one is already sized at its final placement (fixed `aspect-ratio` or an explicit
full-bleed box), so a real `<img style="width:100%;height:100%;object-fit:cover">` dropped
inside it, or a `background-image: url(...)` with `background-size: cover` on it, changes
nothing in the layout. The current fill is a flat CSS stand-in in the direction's palette.

Breakpoints: **390** = phone (< 640px), **768** = tablet / split view (640–1023px, the
~720px lab iframe falls here), **1440** = desktop (≥ 1024px).

---

## v1 · Compressed Editorial Type

All images: high-contrast black and white, visible film grain, tight editorial crops.
No colour at all (vermilion is the only colour on the page).

| Slot id | Aspect ratio | 390 | 768 | 1440 | What it shows | Constraints |
|---|---|---|---|---|---|---|
| `v1-taste-hero` | 390: **4:5**. 768/1440: no fixed ratio, it fills a full-height box (right 45% of the viewport × hero height minus the ~48px caption strip; ≈ 648×790 at 1440×900, ≈ 324×770 at 720×900) | full width, directly under the nav | right 45% of the viewport, full hero height | right 45% of the viewport, full hero height | B/W portrait of Monika, standing or in a strong static position (e.g. after a lift), studio or gym wall behind | Desktop: paper-coloured headline letters cross the **left 30–40% of the frame across the upper middle** (roughly 25–75% of the height). Keep that zone mid-to-dark grey and even (no bright highlights), subject's face right of centre. Phone: the bottom ~25% of the frame sits under two paper-coloured lines ("STRONGER / BODY."); keep it dark and calm. Use `object-position` to tune. |
| `v1-taste-offer-1` | 1:1 (390: **4:3**) | full width, under the offer title | right 4 of 12 columns | columns 10–12 (~310px) | Personal Training: tight crop on a coaching moment (hands correcting a lift, grip on a bar) | B/W, grain; crop tight, no full-body wide shot. Hover zooms the image 1.03 inside the frame, so leave 3% safe margin. |
| `v1-taste-offer-2` | 1:1 (390: **4:3**) | as above | as above | as above | Online Coaching: crop of training planning (notebook, phone with a video analysis frame, timer) | B/W, grain; no screen UI with legible fake data. |
| `v1-taste-offer-3` | 1:1 (390: **4:3**) | as above | as above | as above | Classes & Afroletics: group movement crop, feet or arms in motion, music energy | B/W, grain; faces optional, consent needed for group members. |
| `v1-taste-about` | 4:5 (768: **16:10**) | full width, after the text | full width, after the text | columns 8–12 (~537×670) | Monika in training, a candid moment | B/W, grain. On 768 it is cropped to 16:10, so keep the subject in the centre band. |
| `v1-taste-steps` | 3:4 (390/768: **4:3**) | full width, after the step list | full width, after the step list | columns 1–5 (~537×716), left of the step list | Calisthenics skill (e.g. a hold on bars or rings) | B/W, grain. Subject centred so both the 3:4 and 4:3 crops work. |

---

## v2 · Motion Blur Sport

All images: slow-shutter panning shots, motion blur trailing left → right, warm rim light
(amber / umber grading), near-black backgrounds, film grain. The warm grade lives in the
photos only; the UI stays charcoal / ash / ember.

| Slot id | Aspect ratio | 390 | 768 | 1440 | What it shows | Constraints |
|---|---|---|---|---|---|---|
| `v2-taste-hero` | No fixed ratio: full-bleed box, 100% viewport width × hero height (100svh, min 640px, max 1200px) **plus 8% overscan top and bottom** for the scroll parallax (box is 116% of the hero height) | full bleed behind the text | full bleed behind the text | full bleed behind the text | Monika mid-sprint or mid-jump, motion blur trailing left to right, rim-lit against black | Desktop: **keep the left ~45% darkest** (the slanted headline, lead and CTA sit there over a left scrim); put the sharp subject in the right half, roughly 55–85% across, vertically centred. Phone: text sits in the **bottom ~60%** over a bottom-up scrim, so the subject should read in the top 40%. The hero's bottom edge is cut on a ~6° slant (lower-right corner removed), so nothing important in the bottom-right 10%. |
| `v2-taste-offer-1` | 16:10, clipped to a parallelogram (left/right edges lean ~10% of the width) | full width | ~92% width, offset left/right per row | 6/11 of an 80%-wide row, rows staggered 0 / 10 / 20% to the right | Personal Training: a lift or coaching moment with a panning blur | The parallelogram clip removes ~10% at the bottom-left and top-right corners: keep the subject in the centre 80%. The big orange "01" overlaps the bottom-left corner. Hover zooms the image 1.03. |
| `v2-taste-offer-2` | 16:10, parallelogram | as above | as above | as above | Online Coaching: phone or laptop video analysis in a dark room, screen glow, motion in the frame | As above; no legible fake UI data. |
| `v2-taste-offer-3` | 16:10, parallelogram | as above | as above | as above | Classes & Afroletics: group in motion, dance energy, blur streaks | As above. |
| `v2-taste-about` | 4:5, right edge slanted (bottom-right 14% cut) | ~90% width, bleeds off the left edge | ~82% width, bleeds off the left edge | left 46% of the viewport, bleeds off the left edge (~640×800) | Monika, a calmer portrait in the same warm rim light, slight motion | Keep the subject left of centre; the right edge is cut on a slant. |
| `v2-taste-steps` | 21:9 (390/768: **16:9**), a full-bleed band clipped top-left→top-right and bottom on a ~6° slant | full bleed | full bleed | full bleed (~1440×617) | Calisthenics skill with a panning blur (e.g. a muscle-up or a swing on bars) | The top-left and bottom-right ~10.5vw are cut away on a slant; keep the subject in the vertical middle 60%. |

---

## v3 · Stippled Technical Sport

All images: stipple / dot-shaded **ink illustrations** in Graphite #17191B (no photography),
drawn on a ground of exactly **Bone Paper #EEEAE1** (or exported with a transparent
background) so they sit seamlessly on the page. Fine, even dots; no grey fills, no outlines
around the frame. The stand-in is a soft oval stipple zone on bone paper (a CSS `::before`);
it hides itself automatically once the slot contains an `<img>` (`.v3-slot:has(img)::before`).

| Slot id | Aspect ratio | 390 | 768 | 1440 | What it shows | Constraints |
|---|---|---|---|---|---|---|
| `v3-taste-hero` | **4:5** | full width under the hero text and CTA | left-aligned, up to 560px wide, under the text | columns 7–12, centred; width = min(620px, (viewport height − 214px) × 0.8) → ≈ 550×690 at 1440×900 | Isolated stippled figure of Monika at the bottom of a squat (or front squat) holding a bar, side view, facing left | **The callouts are live HTML/SVG on top of the image and do not move.** In the 400×500 drawing coordinates: hip joint at (159, 335) = 39.8% / 67%, knee at (240, 360) = 60% / 72%, bar path runs from (250, 70) to (244, 300) = x ≈ 61–62%, y 14% → 60%; ground line at y 468 (93.6%). Draw the figure so the hip and knee sit on those points (thigh roughly 17° below horizontal, knee angle ≈ 92°), the bar travels on the cobalt line, and the feet stand on the ground line. Keep the top-left 25% × 15% (the "SET 3 × 8" tag) and the label zones at left 0–26% / y ≈ 55–62% and right 76–100% / y ≈ 8–12% and 76–86% free of dense stipple. |
| `v3-taste-offer-1` | **4:3** | full width | left 5/12 of the row, beside the spec table | one third of the row (~425×320) | Stippled vignette: a coached lift (e.g. a deadlift setup with a hand cue) | Vignette fades out to bone paper at the edges; subject centred. A hairline frame is drawn by CSS. |
| `v3-taste-offer-2` | **4:3** | as above | as above | as above | Stippled vignette: training planning (notebook with a set × rep table, phone on a tripod) | As above; any writing in the drawing should be illegible scribble. |
| `v3-taste-offer-3` | **4:3** | as above | as above | as above | Stippled vignette: group movement / Afroletics, two or three figures mid-step | As above. |
| `v3-taste-about` | **4:5** | full width after the about text | up to 560px, after the about text | columns 1–5 (~537×670) | Stippled portrait of Monika, half body, calm | Vignette on bone paper, subject centred. |
| `v3-taste-steps` | **4:3** | full width under the heading | up to 560px under the heading | columns 8–12 (~537×403), right of the heading | Stippled calisthenics skill (e.g. an L-sit or a front lever on rings) | Vignette on bone paper; keep the figure in the centre 70%. |

---

## v4 · Halftone Sticker Pop

All images: high-contrast **black-and-white halftone** prints (coarse dot screen, ~8–12px
dots at final size), like cut-outs from a gig poster. No colour in the photos; lemon, blue
and white come from the page. The stand-in is an ink dot screen on white (a CSS `::before`)
that hides itself once the slot contains an `<img>`.

| Slot id | Aspect ratio | 390 | 768 | 1440 | What it shows | Constraints |
|---|---|---|---|---|---|---|
| `v4-taste-hero` | **4:5** | ~78% of the width, top of the hero, rotated −4° | columns 1–6 (~300×375 at 720), rotated −4° | columns 1–5 (~460×575), centre-left, rotated −4° | Monika as a **cut-out**: full or 3/4 body in an energetic pose (mid-movement, arms up, Afroletics energy), halftoned | Deliver a **transparent PNG/WebP cut-out** (subject only, no background). The white die-cut edge and the ink offset shadow are drawn by CSS `drop-shadow` filters around the image's alpha, so they follow her silhouette automatically; the stand-in's polygon `clip-path` switches off when an `<img>` is present. The headline strips overlap the **right ~15%** of the frame (desktop) or the **bottom ~15%** (phone/tablet), and badges sit at the top-centre and right edge: keep the face in the upper-left two thirds. |
| `v4-taste-offer-1` | **4:3** | full card width (card ≈ 340px) | half the row | one third of the row (~390×290), inside a white sticker card rotated −2.5° | Personal Training: halftone crop of a 1:1 coaching moment | Ink keyline is drawn by CSS; the blue "01" badge covers the top-left ~50px corner. |
| `v4-taste-offer-2` | **4:3** | as above | as above | as above, card rotated +1.8° | Online Coaching: halftone of phone/laptop video check-in | As above ("02" badge top-left). |
| `v4-taste-offer-3` | **4:3** | as above | as above | as above, card rotated −1.2° | Classes & Afroletics: halftone of the group dancing / moving to music | As above ("03" badge top-left). |
| `v4-taste-about` | **4:5** | full width minus 8%, rotated +3° | columns 1–10, rotated +3° | columns 1–5 (~520×650), rotated +3°, over a hatched block | Monika portrait, smiling or mid-laugh, halftoned | 7px white sticker border and ink offset shadow are CSS; image fills the frame edge to edge (`object-fit: cover`). |
| `v4-taste-steps` | **4:3** | full width minus 14px, rotated −3° | columns 2–11, rotated −3° | columns 8–12 (~530×400), rotated −3°, over a dot field | Calisthenics skill (handstand, muscle-up), halftoned | Subject centred; rotation crops nothing (the frame rotates, not the image). |
