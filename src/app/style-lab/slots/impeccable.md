# Image slots · Impeccable builds

Every slot is a `div[data-slot]` with `role="img"` and the `aria-label` from CONTENT. Each one is sized by
`aspect-ratio` (or by the hero box) at its final placement, so an `<img style="object-fit:cover">`
or a `background-image: cover` drops in without moving anything. Breakpoints: phone < 700px,
mid 700–1099px (this includes the ~720px split view), wide ≥ 1100px.

## v1 · Compressed Editorial Type

Every image is **high-contrast black and white with film grain**: no colour, no colour cast.
Vermilion is the only colour on the page.

| Slot id | Aspect | 390 | 768 / 720 | 1440 | What it shows | Constraints |
|---|---|---|---|---|---|---|
| `v1-impeccable-hero` | 4:5 on phone; on mid/wide it fills the box (≈ 0.6–0.9 : 1 portrait, full hero height minus the 44px caption strip) | Full width, directly under the masthead. The headline overlaps its bottom 1.5 lines. | Right 45% of the viewport, full hero height | Right 45%, full hero height (max 1000px) | Monika, a studio portrait from waist or chest up. She is looking past the camera, with a hard side light. | Paper-coloured knockout letters run over the **left 35% of the frame** (mid/wide) and the **bottom 25%** (phone), so keep those areas dark and low-detail: a dark seamless backdrop or deep shadow side. Put the face in the right/upper third. Use `object-position` to keep the subject right of centre. |
| `v1-impeccable-offer-1` | 4:5 | 72% wide, right-aligned, under the title | Columns 8–12 | Columns 10–12 | Tight crop of PT in action: hands on a barbell or a coaching cue on a client's shoulder | B/W, grain. Crop on the movement rather than faces. |
| `v1-impeccable-offer-2` | 4:5 | same | same | same | Training planning: a phone with a video analysis, a notebook, or a chalked hand | B/W, grain, still-life feel |
| `v1-impeccable-offer-3` | 4:5 | same | same | same | Group or Afroletics class mid-movement | B/W. Motion is fine, but no colour. |
| `v1-impeccable-about` | 4:5 | Full width above the text | Columns 1–5, sticky | Columns 1–5, sticky | Monika training, as a candid editorial portrait | B/W, grain. The mono caption sits under it. |
| `v1-impeccable-steps` | 21:9 | Full width | Full width | Full content width | A calisthenics skill (front lever, handstand) as a wide panorama with a lot of negative space | B/W. Keep the subject small in a big frame, as an editorial spread. |

## v2 · Motion Blur Sport

All images use **slow-shutter panning, warm amber/umber grading, near-black backgrounds, grain, and
rim light**. The UI palette stays charcoal, ash, and ember. The warmth lives only in the photos.

| Slot id | Aspect | 390 | 768 / 720 | 1440 | What it shows | Constraints |
|---|---|---|---|---|---|---|
| `v2-impeccable-hero` | Full-bleed box: 100% × max(640px, 100svh). The image box extends 6% above and 14% below for parallax, and the bottom is cut on a 6° slant. | Full-bleed, full screen | Full-bleed | Full-bleed | Monika mid-sprint or mid-jump, panning blur trailing left to right | **Left 40% darkest** (a scrim sits there, and the headline and CTA sit on it). Subject in the right half. On phone the bottom 55% carries text, so the subject should sit high. Use landscape ≥ 2400px wide. |
| `v2-impeccable-offer-1` | 5:4, shown as a parallelogram (8% slant on each side) | Full width | Half width, offset | Half of row, rows step right by 8vw | Personal training effort shot with rim light | Keep the subject inside the central 84% so the slanted cut doesn't clip it |
| `v2-impeccable-offer-2` | 5:4, parallelogram | same | same | same | Online coaching: a phone or laptop glow in a dark gym, warm light | same |
| `v2-impeccable-offer-3` | 5:4, parallelogram | same | same | same | Group class or Afroletics in motion, with blur | same |
| `v2-impeccable-about` | 4:5, parallelogram (14% slant) | 86% wide, right-aligned | Columns 8–12 | Columns 8–12 | Monika portrait, warm rim light, dark ground | Keep the face in the central 70% horizontally |
| `v2-impeccable-steps` | 21:9 (4:3 on phone, min-height 220–300px). The band is cut top and bottom on a 6° slant and drifts ±4% horizontally on scroll. | Full-bleed | Full-bleed | Full-bleed | A calisthenics skill as a panning shot, horizontal blur | Leave ~11vw of safe space at the top-left and bottom-right corners, which the diagonal cuts remove |

## v3 · Stippled Technical Sport

No photography. Every slot is a **stipple / dot-shaded ink illustration in Graphite `#17191B` on Bone
Paper `#EEEAE1`**. The illustration's paper must be exactly `#EEEAE1`, or a transparent PNG/SVG, so
it sits seamlessly on the page. The crop marks, figure numbers, and callouts are HTML/SVG and stay in place.

| Slot id | Aspect | 390 | 768 / 720 | 1440 | What it shows | Constraints |
|---|---|---|---|---|---|---|
| `v3-impeccable-hero` | 4:5 | Full width minus 20px, below the CTA | Up to 520px wide, right-aligned below the text (< 900px); centre-right column (≥ 900px) | Columns 7–12, centred, width = min(column, (100svh − 210px) × 0.8) | Monika in the bottom of a back squat, side view, barbell on her back, isolated with no background | **The annotation overlay is fixed to this frame** (viewBox 400 × 500): bar centre at (196, 64) → 39% / 13%; hip joint at (160, 300) → 40% / 60%; knee at (250, 340) → 62.5% / 68%; ankle at (214, 428) → 53.5% / 85.6%. Knee angle ≈ 92°. Draw the figure to these joints. Keep the top-left corner and the left 25% at 15–20% and 65–72% height free for the callouts. |
| `v3-impeccable-offer-1` | 4:3 | Full width of the sheet | Left 5/12 of the sheet | One of three columns, full sheet width | Small stippled vignette: a coach's hand cueing a hip hinge, or a kettlebell | Centred subject, generous paper margin; "FIG. 02" sits top-left |
| `v3-impeccable-offer-2` | 4:3 | same | same | same | Phone with a video-analysis frame, drawn as stipple | same, "FIG. 03" top-left |
| `v3-impeccable-offer-3` | 4:3 | same | same | same | Two or three figures mid-movement (Afroletics) | same, "FIG. 04" top-left |
| `v3-impeccable-about` | 4:5 | Full width minus 20px | Columns 1–5 (sticky) | Columns 1–5 (sticky) | Stippled portrait of Monika, three-quarter, calm | Caption row below (FIG. 05) is HTML. No background. |
| `v3-impeccable-steps` | 3:4 | Full width minus 20px | Columns 1–5 | Columns 1–4 | Calisthenics skill (handstand or front lever) as a stipple figure | Vertical composition. The protocol axis runs beside it on the right. |

## v4 · Halftone Sticker Pop

Every image is a **high-contrast black-and-white halftone (coarse dot screen, ~8–11px cells at
1×)**, printed in Halftone Ink `#141414` on white. Treat each one as a sticker. CSS supplies the white
die-cut margin, the ink keyline, the hard 6–8px ink offset shadow, and the rotation. No colour in the images.

| Slot id | Aspect | 390 | 768 / 720 | 1440 | What it shows | Constraints |
|---|---|---|---|---|---|---|
| `v4-impeccable-hero` | 4:5, die-cut with chamfered corners, rotated −4° | 78% wide (max 400px), centred above the headline | Columns 1–5 beside the headline (≥ 800px); stacked as on phone below 800px | Columns 1–5, max 470px, centre-left; the headline overlaps its right edge | Monika as a full-body or ¾ cut-out mid-move (Afroletics energy: a jump, a punch, arms up) | Ideally a **transparent cut-out PNG**. Halftone the subject only and keep the background white so it reads as one sticker. Keep the **top-right corner** (the starburst covers it) and the **bottom-left corner** (the stamp covers it) free of face and hands. |
| `v4-impeccable-offer-1` | 4:3 | Full sticker width | Full sticker width (max 560px column) | One of three stickers | PT in action, halftone | Subject centred. The blue number badge covers the top-right ~60px. |
| `v4-impeccable-offer-2` | 4:3 | same | same | same | Phone or laptop with a training plan, halftone | same |
| `v4-impeccable-offer-3` | 4:3 | same | same | same | Group or Afroletics class, halftone, mid-move | same |
| `v4-impeccable-about` | 4:5, rotated 3°, full-bleed inside the white sticker margin | 86% wide (max 440px), centred, above the text | Columns 1–5 on the blue section | Columns 1–5 on the blue section | Monika portrait, smiling or mid-laugh, halftone | It sits on Pop Blue `#2360D2`. The white sticker margin separates it, so the image can stay pure black and white. |
| `v4-impeccable-steps` | 1:1, rotated −2° | 80% wide (max 420px), centred | Columns 1–5 | Columns 1–4 | Calisthenics skill (handstand or L-sit), halftone | Square crop with the subject centred and a white background |
