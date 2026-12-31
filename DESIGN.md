# Design system

Editorial Swiss portfolio for Tong Tawatchai. Warm paper canvas, condensed display type, one emerald accent, hairline structure.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| Canvas | `#F2F2F0` | Page background |
| Surface | `#FAFAF8` | Archive band, quote box |
| Ink | `#141414` | Primary text |
| Muted | `#5E605D` | Secondary text. Contrast on `#F2F2F0` is above 4.5:1 |
| Rule | `rgba(20, 20, 20, 0.14)` | Hairline dividers |
| Accent | `#007A4D` | Emerald circle, primary actions, active language |
| Accent hover | `#00613D` | Hover on emerald actions |
| Accent soft | `rgba(0, 122, 77, 0.08)` | Status tags only |

No gradients, neon glow, glass panels, or secondary accent colours.

## Typography

- Display (Latin wordmark, indices, numerals): `Barlow Condensed` 700/800
- Body and UI (English): `Plus Jakarta Sans` 400/500/600/700
- Thai: `K2D` 400/500/600/700
- Mixed stack: English stays in Plus Jakarta Sans; Thai glyphs fall through to K2D
- Thai body line-height: `1.7`
- Thai headings line-height: `1.35` minimum
- Dates and project numbers: `tabular-nums`
- Headings: `text-wrap: balance`
- Body: `text-wrap: pretty`
- Uppercase is reserved for condensed Latin poster display and small index labels

When the document language is Thai, section titles switch to K2D so vowels and tone marks are not clipped. Thai eyebrow and section labels drop wide tracking and use `letter-spacing: 0.01em` with no uppercase transform. The hero wordmark `TONG TAWATCHAI` stays in Barlow Condensed.

## Controls

Buttons, the language switch, filter tabs, and project cards use a subtle `4–6px` radius. Primary actions are `6px` with a short hover lift; chips and status badges are `4px`. Buttons share `.btn` with `.btn-primary`, `.btn-outline` or `.btn-quiet`; capability chips use `.chip`. Focus stays on the emerald `2px` outline.

## Spacing and layout

- Page max width: `1280px`
- Horizontal padding: `20px` mobile, `32px` from `sm`
- Section padding: `64px` vertical
- Header height: `72px` minimum
- Touch targets: `44px` minimum
- Hero: `min-h-[100svh]`
- Hairline grid for the verified snapshot strip
- Case studies open in a right-hand drawer

## Portrait

Three studio photographs form the portrait system.

- Hero: `public/images/tong-hero-color-cutout.webp`. The black-tee close-up is segmented with `rembg` (`birefnet-portrait`), edge-refined, and kept in natural colour as a cutout over the solid emerald circle `#007A4D`. Below 640px it spans the full screen width so the shoulders run off both edges. The cutout sits flush on the hero’s bottom hairline, with the crown gently breaking the circle. Shoulder edges stay sharp; the black tee is not faded into the paper.
- Experience: `public/images/tong-fullbody-color-cutout.webp`. The full-length black-tee portrait is cut out the same way, in natural colour, stays beside Experience and Education while that section is read, and grounds on the section’s bottom hairline.
- Connect: no portrait.

The `/hr` page keeps the photographs in natural colour: `tong-hero-color-cutout.webp` over the emerald circle, and `tong-seated.webp`, `tong-side.webp` and `tong-full.webp` uncropped and unfiltered.

## Motion

Staggered hero reveal, a slow breath on the emerald circle, hairline hover on project cards, button press scale, and drawer transitions. All motion yields to `prefers-reduced-motion`.

## Content governance

Only verified profile facts are shown.

Do not add unverified KPIs, percentage skill bars, earlier employers, a year-by-year CHANEL title history, a private phone number, a home address, or an unconfirmed legal surname. Display name is **Tong Tawatchai** / **ตอง ธวัชชัย**.

CHANEL is former experience (`Aug 2016 – Aug 2026`), not a current-employer headline.

Completed initiatives are described qualitatively. The skincare project does not claim causal sales uplift.

ITU Academy is labelled as a course-completion badge, not a certification.
