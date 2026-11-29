# Visual system for a campaign landing page

Use this guide to turn a brand direction into measurable type, spacing, action
and imagery decisions. The values are starting points. Replace them with the
customer's tokens when they exist, and record each departure with a reason.

## Type scale

| Role         | Desktop (≥1024px) | Mobile (≤480px) | Weight  | Line height | Tracking |
| ------------ | ----------------- | --------------- | ------- | ----------- | -------- |
| Hero heading | 56–72px           | 36–42px         | 600–700 | 1.02–1.08   | -0.035em |
| Section head | 36–44px           | 28–32px         | 600     | 1.1         | -0.025em |
| Card heading | 20–24px           | 20px            | 600     | 1.25        | -0.01em  |
| Lead text    | 18–20px           | 17–18px         | 400     | 1.55        | 0        |
| Body         | 16–18px           | 16px            | 400     | 1.6         | 0        |
| Small, label | 13–14px           | 13px            | 500     | 1.4         | 0        |

Use fluid sizes with `clamp()`. Limit headings to 14–18 words and body lines to
60–75 characters. Apply `text-wrap: balance` to headings. Vietnamese needs 5–10%
more line height than English for diacritics. Check the longest localized string.

## Actions

- One primary action per viewport. Repeat the same primary action in the hero,
  mid-page and closing section.
- Primary button: filled accent, white or near-black text with at least 4.5:1
  contrast, 48px high on desktop and mobile, 20–28px horizontal padding, 10–14px
  radius, weight 600.
- Secondary button: transparent with a 1px border at the same height.
- Minimum target 44×44 CSS px with 8px between targets.
- Every state is visible: hover, focus-visible (2px outline with 2px offset),
  active, disabled and loading.
- Install commands sit in a code block with a copy button and a status
  announced to assistive technology.

## Layout and rhythm

- Content width 1120–1200px, with a 720px reading column for prose.
- Vertical rhythm between sections: 96–128px desktop, 56–72px mobile.
- The hero fits the offer, the primary action and the key image above the fold at
  1440×900 and 390×844.
- Alternate section density. Follow a dense grid with a quiet statement.
- Cards use 16–24px radius, a 1px border and 24–32px padding. Hover may lift
  by at most 4px and never shifts layout.

## Imagery and 3D

- Every landing page has one hero visual that shows the real offer. A generic
  gradient or stock scene fails this test.
- Real product output is shown at readable size, with a label that states
  whether the data is synthetic.
- Interactive 3D is progressive enhancement. Ship a static image that carries
  the same message and use it for narrow screens, `prefers-reduced-motion`, no
  WebGL and loading. Load the 3D bundle after first paint with a dynamic import.
  Pause rendering when the canvas is off screen or the tab is hidden. Cap pixel
  ratio at 2 and keep the scene under about 300 KB of JavaScript and 500 KB of
  assets. Give the canvas `aria-hidden` when it is decorative.
- Raster images are WebP or AVIF with intrinsic width and height. Only the hero
  image is eager and high priority.

## Review thresholds

Fail the visual pass when any of these holds on the rendered page:

- the hero heading is under 48px at 1440px wide, or under 32px at 390px wide
- the primary button is under 44px high or has no distinct hover and focus state
- the hero has no image, product output or 3D scene
- more than one filled primary button appears in a single viewport
- body text is under 16px or below 4.5:1 contrast
- horizontal scroll appears at 320px
