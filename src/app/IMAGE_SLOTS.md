# GymMoni Style Lab: Image Slots

Every image position in the 8 Style Lab versions, ready for the real images.
No image has been generated or sourced yet; each slot currently holds a flat CSS stand-in at its
final size and placement, so a real image drops in with zero layout changes.

- **Prompts** (below, per direction) are built from each direction's inspo image recipe
  (Higgsfield `gpt_image_2` @ 2K) with [SUBJECT] filled in for GymMoni. Both engines of a direction
  share the same art direction; only crop and slot geometry differ.
- **Slot tables** (further down, per version) list slot id (`data-slot` in the markup), aspect
  ratio, placement at 390 / 768 / 1440 and constraints.
- Swap-in: replace the stand-in element's background with `background-image` (cover) or put an
  `<img style="width:100%;height:100%;object-fit:cover">` inside it. Keep `role`/`aria-label`
  or move the alt text to the `<img>`.

---

## Prompts

### Direction 1 · Compressed Editorial Type
Source recipes: Compressed Sport Mono `01M6MF3AXE3WGFWM8NVH26VR41`, Acid Compression
`01M6MF4RTSCRDSD4DH9GWHEEXP`.

**Hero (tall portrait, right ~45%)**
> [SUBJECT: Monika, a female fitness coach with long dark hair, mid-movement in a dynamic lunge
> with one arm driving forward, fitted black training top and dark leggings, face turned three-quarters toward camera,
> focused and confident] Rendered as a high-fidelity black-and-white editorial sports photograph
> with natural sharp detail on skin and fabric, crisp focus, high contrast and visible film grain,
> at 2K. Strict palette: pure monochrome only, deep charcoal blacks, mid greys and paper-white
> highlights; exclude all colour, colour casts, gradients and glossy retouching. Lighting: hard
> directional studio light from the upper right, deep shadows falling across the body. Background:
> smooth matte light-grey wall with slight tonal variation. Composition: tall vertical portrait
> (4:5 on mobile, full-height ~3:4 crop on desktop), subject filling the right two-thirds of the
> frame, the left third of the frame calm and even in tone so large condensed knockout type can
> overlap the image's left edge.

**Offers / Über mich / Steps (B/W editorial crops)**
> [SUBJECT: one of: (offer 1) Monika spotting a client's squat, hands guiding hips; (offer 2) Monika
> at a table reviewing a training plan on a laptop and notebook; (offer 3) a small group mid-Afroletics
> move, arms up, motion in hair and clothes; (about) Monika close portrait, chalk on hands, calm
> eye contact; (steps) Monika holding a calisthenics skill, e.g. an L-sit on parallettes]
> Same treatment as the hero: high-contrast black-and-white editorial photograph, film grain, tight
> crop on body and movement, monochrome only, matte grey background, hard side light, 2K.

### Direction 2 · Motion Blur Sport
Source recipes: Smeared Ember Grit `01M6MFJ1MAXJV5SCG333VA6WF8`, Ember Motion Blur
`01M6MFBR69H3WGHMAVRNZKTE6K`, Kinetic Smear `01M6MFDCYE2Q1ZG6S6VRRX9PHH`.

**Hero (full-bleed)**
> [SUBJECT: Monika, a female fitness coach with long dark hair, mid-sprint or in the top of an
> explosive jump in a dark gym, black training top, body driving to the right, the motion trail
> streaking out behind her to the left] Documentary sports photograph shot on film with a slow
> shutter and deliberate horizontal panning blur that smears the limbs and background from left to
> right, crisp focus only on her face and leading shoulder, subtle film grain, 2K. Strict palette:
> ember charcoal, burnt umber, raw sand highlights and a single ember-orange rim of light; exclude
> cool blues, greens, pure white and pastels. Lighting: warm low-key tungsten rim light from the
> right, chiaroscuro shadows, glowing skin highlights. Background: dark out-of-focus gym interior
> fading to near-black. Composition: wide 16:9 (also crop-safe at 9:16), subject on the right
> two-thirds, the left 40% the darkest area of the frame and empty for a slanted headline and the CTA
> in the lower left.

**Offers / Über mich / Steps**
> [SUBJECT: one of: (offer 1) Monika coaching a client through a kettlebell swing; (offer 2) Monika
> filming a client's lift on a phone for video analysis; (offer 3) an Afroletics class mid-step, a blur
> of arms and bodies; (about) Monika in a dark gym, chalked hands, half her face in warm rim light;
> (steps) Monika swinging through a calisthenics move on rings] Same treatment as the hero: panning
> motion blur, film grain, warm tungsten rim light, near-black background, ember/umber/sand palette, 2K.

### Direction 3 · Stippled Technical Sport
Source recipes: Grain Chrome Orbit `01M6MF5BPJHCA0MA1VFYGJSY4Z`, Frosted Specimen
`01M6MFC26XF3MSJB29Q54PFN21` (paper and labelling only).

**Hero (isolated illustration, centre-right)**
> [SUBJECT: Monika, a female fitness coach with long hair tied back, at the bottom of a barbell back squat
> in side profile, thighs just below parallel, bar on her upper back] Rendered as a stippled ink
> illustration built entirely from fine black dots of varying density (no line hatching, no
> photographic smoothness), precise anatomical proportion, high-fidelity detail in hands, knees and
> feet, 2K. Strict palette: graphite ink #17191B dots on Bone Paper #EEEAE1 only; exclude colour,
> grey wash, gradients, text, logos, annotation lines (annotations are added in code). Lighting implied
> from the upper left, shadows denser on the right. Background: plain, flat Bone Paper #EEEAE1, exactly
> that colour, no texture or vignette, so the illustration sits seamlessly on the page. Composition:
> subject isolated with generous empty paper on all sides (square or 4:5), so callout leader lines can
> attach to knee, hip, ankle and the bar path.

**Offers / Über mich / Steps (stippled vignettes)**
> [SUBJECT: one of: (offer 1) a kettlebell and two hands gripping its handle; (offer 2) a phone on a
> tripod beside a notebook with a training plan; (offer 3) a pair of feet mid-dance-step in trainers;
> (about) Monika head-and-shoulders portrait, three-quarter view; (steps) Monika in an L-sit on
> parallettes, side view] Same treatment: stippled graphite dots only on flat Bone Paper #EEEAE1, isolated
> subject, no text or lines, 2K.

### Direction 4 · Halftone Sticker Pop
Source recipes: Crimson Halftone Collage `01M6MFAHSY2ZEQZ54S4CN7HV6Q`, Scrapbook Shout
`01M6MFASS58A09N7NGJPS68M6M`.

**Hero (sticker cut-out, centre-left)**
> [SUBJECT: Monika, a female fitness coach with long dark hair, full body in a joyful, energetic
> Afroletics dance pose, one knee up and arms thrown wide, laughing, cropped at mid-shin] Rendered as a
> high-contrast black-and-white halftone photograph with a coarse visible dot screen, like a single-ink
> screenprint, crisp dot edges and no smooth gradients, 2K. Strict palette: pure black ink and
> off-white only; exclude colour, skin tones, 3D rendering and text. Lighting hard and frontal,
> highlights blown out to bare paper, shadows solid black. Isolated cut-out on a transparent (or flat
> pure white) background with clean edges, so a white die-cut border and offset shadow can be added
> in code. Composition: vertical ~4:5, figure fills the frame.

**Offers / Über mich / Steps (halftone sticker cut-outs)**
> [SUBJECT: one of: (offer 1) Monika and a client high-fiving after a set; (offer 2) a phone showing a
> training plan held in a hand; (offer 3) three people mid-Afroletics jump; (about) Monika laughing,
> head-and-shoulders; (steps) Monika in a handstand] Same treatment: coarse black halftone
> screenprint, black and off-white only, hard frontal light, isolated cut-out on a transparent
> background, 2K.

---

## Slot tables

Source files: `src/app/style-lab/slots/impeccable.md` and `src/app/style-lab/slots/taste.md` (the builders' own lists; this section is a copy).

**v3 note:** the hero annotations (joint angles, bar path) are placed in code at fixed coordinates, and the two engines use different coordinates. Generate the v3 hero illustration to the joint positions listed in each engine's v3 table, so one drawing per engine, or adjust the annotation layer to the final drawing.

### Image slots · Impeccable builds

Every slot is a `div[data-slot]` with `role="img"` and the `aria-label` from CONTENT. Each one is sized by
`aspect-ratio` (or by the hero box) at its final placement, so an `<img style="object-fit:cover">`
or a `background-image: cover` drops in without moving anything. Breakpoints: phone < 700px,
mid 700–1099px (this includes the ~720px split view), wide ≥ 1100px.

#### v1 · Compressed Editorial Type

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

#### v2 · Motion Blur Sport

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

#### v3 · Stippled Technical Sport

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

#### v4 · Halftone Sticker Pop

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

---

### Image slots · Taste engine

Every slot is an element with `data-slot`, `role="img"` and the `aria-label` from `CONTENT`.
Each one is already sized at its final placement (fixed `aspect-ratio` or an explicit
full-bleed box), so a real `<img style="width:100%;height:100%;object-fit:cover">` dropped
inside it, or a `background-image: url(...)` with `background-size: cover` on it, changes
nothing in the layout. The current fill is a flat CSS stand-in in the direction's palette.

Breakpoints: **390** = phone (< 640px), **768** = tablet / split view (640–1023px, the
~720px lab iframe falls here), **1440** = desktop (≥ 1024px).

---

#### v1 · Compressed Editorial Type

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

#### v2 · Motion Blur Sport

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

#### v3 · Stippled Technical Sport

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

#### v4 · Halftone Sticker Pop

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

