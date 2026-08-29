# ZETA.UZ branded product image v2 prompts

Mode: built-in image generation/editing. The three product cutouts were edited from the original project images, visually inspected, and saved as new non-destructive `-v2.png` assets.

Final assets:

- `public/products/zeta-run-pro-v2.png`
- `public/products/zeta-ellipse-e8-v2.png`
- `public/products/zeta-station-x5-v2.png`

The built-in editor produced the product cutout and the branded RGB render in separate passes. The final PNG uses the AI-generated clean alpha mask combined with the AI-generated branded render, preserving exact `ZETA` lettering and real transparency.

## ZETA RUN PRO

Transparent cutout prompt:

```text
Use case: background-extraction
Asset type: transparent ecommerce product cutout
Input images: Image 1: edit target, treadmill on a mistakenly rendered checkerboard
Primary request: remove every checkerboard square and all background pixels; return the exact treadmill on a genuinely transparent PNG alpha channel
Constraints: change only the background; keep the machine, its geometry, scale, angle, details and colors unchanged; outside the product must be actual transparency with alpha=0; clean anti-aliased edges; no halo; no shadow; no text; no logo; no watermark
Avoid: visible checkerboard, white background, gray background, opaque pixels outside the product, scenery, restyling
```

Branding prompt:

```text
Use case: precise-object-edit
Asset type: branded transparent ecommerce product cutout for ZETA.UZ
Input images: Image 1: edit target, transparent cutout of a black commercial treadmill
Primary request: add only the exact brand word "ZETA" as a premium white equipment wordmark on the visible outer side rail of the running deck, centered along the side panel
Text (verbatim): "ZETA"
Style/medium: realistic factory-applied branding, clean condensed uppercase sans-serif lettering, aligned to the deck perspective
Constraints: change only by adding the exact four-letter wordmark; preserve the treadmill geometry, console, deck, lighting, colors, scale, viewpoint and every other detail; preserve genuine transparent alpha outside the machine; render ZETA exactly once and spelled correctly; no other text; no background; no watermark
Avoid: floating text, oversized logo, changed structure, checkerboard, opaque background, additional labels
```

## ZETA ELLIPSE E8

Transparent cutout prompt:

```text
Use case: background-extraction
Asset type: transparent ecommerce product cutout
Input images: Image 1: edit target, elliptical trainer on a mistakenly rendered checkerboard
Primary request: remove every checkerboard square and all background pixels; return the exact elliptical trainer on a genuinely transparent PNG alpha channel
Constraints: change only the background; keep the machine, its geometry, scale, angle, details and colors unchanged; outside the product must be actual transparency with alpha=0; clean anti-aliased edges; no halo; no shadow; no text; no logo; no watermark
Avoid: visible checkerboard, white background, gray background, opaque pixels outside the product, scenery, restyling
```

Branding prompt:

```text
Use case: precise-object-edit
Asset type: branded transparent ecommerce product cutout for ZETA.UZ
Input images: Image 1: edit target, transparent cutout of a black elliptical trainer
Primary request: add only the exact brand word "ZETA" as a small premium white equipment wordmark on the visible central upright column below the console
Text (verbatim): "ZETA"
Style/medium: realistic factory-applied branding, clean condensed uppercase sans-serif lettering, aligned to the upright surface perspective
Constraints: change only by adding the exact four-letter wordmark; preserve the machine geometry, handles, pedals, lighting, colors, scale, viewpoint and every other detail; preserve genuine transparent alpha outside the machine; render ZETA exactly once and spelled correctly; no other text; no background; no watermark
Avoid: floating text, oversized logo, changed structure, checkerboard, opaque background, additional labels
```

## ZETA STATION X5

Transparent cutout prompt:

```text
Use case: background-extraction
Asset type: transparent ecommerce product cutout
Input images: Image 1: edit target, strength station on a mistakenly rendered checkerboard
Primary request: remove every checkerboard square and all background pixels; return the exact strength station on a genuinely transparent PNG alpha channel
Constraints: change only the background; keep the machine, its geometry, scale, angle, details and colors unchanged; outside the product must be actual transparency with alpha=0; clean anti-aliased edges; no halo; no shadow; no text; no logo; no watermark
Avoid: visible checkerboard, white background, gray background, opaque pixels outside the product, scenery, restyling
```

Branding prompt:

```text
Use case: precise-object-edit
Asset type: branded transparent ecommerce product cutout for ZETA.UZ
Input images: Image 1: edit target, transparent cutout of a black strength station
Primary request: add only the exact brand word "ZETA" as a small premium white equipment wordmark centered on the visible upper front crossbeam
Text (verbatim): "ZETA"
Style/medium: realistic factory-applied branding, clean condensed uppercase sans-serif lettering, aligned to the beam perspective
Constraints: change only by adding the exact four-letter wordmark; preserve the machine geometry, cables, lighting, colors, scale, viewpoint and every other detail; preserve genuine transparent alpha outside the machine; render ZETA exactly once and spelled correctly; no other text; no background; no watermark
Avoid: floating text, oversized logo, changed structure, checkerboard, opaque background, additional labels
```
