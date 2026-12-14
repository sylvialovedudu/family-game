# Token Architecture

Document the token layers, prefixes, naming model, and audit rules for this package.

## Prefixes

| Layer | Prefix | Responsibility |
|---|---|---|
| Reference | `--md-ref-*` | Raw values only |
| System | `--md-sys-*` | Shared semantic roles |
| Component | `--md-comp-*` | Component and region slots |

## Naming Order

Order: prefix > category > component > role > variant > target > state
Source: recorded
Default state: default
CSS name: path segments joined with `-` (`md/comp/button/color/primary/container/hovered` → `--md-comp-button-color-primary-container-hovered`)

| Slot | Layers | Values |
|---|---|---|
| prefix | ref, sys, comp | md |
| category | ref, sys, comp | ref, sys, comp |
| component | comp | button, dialog |
| role | ref, sys, comp | color, font, size, spacing, shadow, opacity, motion |
| variant | ref, sys, comp | neutral, coral, yellow, green, primary, on-primary, secondary, on-secondary, tertiary, on-tertiary, background, on-background, surface, on-surface, surface-variant, on-surface-variant, surface-container, on-surface-container, surface-container-high, on-surface-container-high, inverse, on-inverse, outline, outline-variant, success, on-success, warning, on-warning, sans, type, space, radius, stroke, control, line, family, weight, raised, disabled, instant, header, body, scrim, title |
| target | sys, comp | container, label, corner, padding, border, height, overlay, heading, stroke |
| state | ref, sys, comp | 100, 98, 96, 94, 90, 80, 70, 68, 60, 50, 48, 46, 40, 35, 25, 20, 15, 12, 10, 8, 4, 2, 0, 400, 700, 120, 145, 170, 999, xs, sm, md, lg, xl, 2xl, regular, bold, label, body, title, headline, display, brand, tight, ui, full, default, hovered, pressed, disabled |

Examples:

- `--md-ref-color-neutral-98`
- `--md-sys-color-primary`
- `--md-comp-button-color-primary-container-default`

## Inheritance

```txt
component token -> system token -> reference value
```

## Reference Color Scale

Use numeric palette steps from light to dark:

```txt
100 -> 0
```

- `100` is the lightest visible step in a palette family.
- `0` is the darkest visible step in a palette family.
- Higher numbers must be visually lighter than lower numbers in the same family.
- Semantic color names belong in `sys`, not `ref`.

## Layer Rules

| Layer | Allowed | Forbidden |
|---|---|---|
| Reference | raw color steps, sizes, weights, radius, opacity | semantic roles, component names |
| System | shared roles, foreground/background pairs, spacing roles | component anatomy |
| Component | component slots and states | raw values, direct reference values |

## Near Token Decisions

Use this table when reference tokens are visually or numerically close. Write one row per group of close values, and one row per outcome when a group mixes keeps and merges.

| Candidates | Provenance | Difference | Suggested action | Decision | Rationale | Confirmed by |
|---|---|---|---|---|---|---|
| `--md-ref-color-neutral-98` (`#f6f3ec`) `--md-ref-color-neutral-96` (`#f5f1e8`) | measured, measured | cream modal body vs marketing page canvas; deltaE small | merge into `--md-ref-color-neutral-98` |  | Same warm paper family; marketing crop is noisier JPEG of a slightly yellower wash. |  |
| `--md-ref-color-neutral-94` (`#eae7e0`) `--md-ref-color-neutral-90` (`#ebe2d1`) | measured, measured | list hover vs marketing footer | keep distinct |  | Hover is a cool gray wash on the modal list; footer is a warmer beige band. |  |
| `--md-ref-color-neutral-40` (`#b09991`) `--md-ref-color-neutral-35` (`#a9928a`) | measured, measured | two stripe tones in the game backdrop | keep distinct |  | Diagonal stripe pattern uses two adjacent mauves on purpose. |  |
| `--md-ref-color-neutral-15` (`#70554a`) `--md-ref-color-neutral-12` (`#6c564b`) `--md-ref-color-neutral-8` (`#665249`) | measured, measured, measured | outline vs body ink vs darker ink samples | merge into `--md-ref-color-neutral-12` |  | Screenshot sampling of brown type, outline, and labels land in the same ink cluster. |  |
| `--md-ref-color-coral-50` (`#e2584b`) `--md-ref-color-coral-48` (`#de5b47`) `--md-ref-color-coral-46` (`#df5a47`) | measured, measured, measured | header / PRO / JPEG noise | merge into `--md-ref-color-coral-46` |  | One coral used for headers, confirm, and PRO; extra hexes are measurement noise. |  |
| `--md-ref-color-coral-20` (`#9f5749`) `--md-ref-color-coral-10` (`#9e4a3f`) | measured, measured | HUD icon fill vs wordmark mascot | keep distinct |  | Circular HUD buttons are dustier; mascot cap is a deeper brick. |  |
| `--md-ref-color-yellow-70` (`#f1ca4b`) `--md-ref-color-yellow-68` (`#f0c954`) | measured, measured | selected tab fill | merge into `--md-ref-color-yellow-70` |  | Single mustard tab; two samples from anti-alias. |  |
| `--md-ref-color-green-60` (`#5fb377`) `--md-ref-color-green-40` (`#53a068`) | measured, measured | Duel banner greens | keep distinct |  | Checkerboard banner mixes a light fill and a darker field. |  |
| `--md-ref-size-radius-12` `--md-ref-size-radius-16` `--md-ref-size-radius-20` `--md-ref-size-space-12` `--md-ref-size-space-16` `--md-ref-size-space-20` `--md-ref-size-type-12` `--md-ref-size-type-14` `--md-ref-size-type-16` `--md-ref-size-type-18` | measured, measured, measured, measured, measured, measured, measured, measured, measured, measured | shared 12–20px cluster across radius, space, and type | keep distinct |  | Same numeric steps, different roles: corner vs gap vs type size. |  |
| `--md-ref-size-space-24` `--md-ref-size-type-24` | measured, measured | 24px space vs 24px type | keep distinct |  | Article title size is not the same token as section gap. |  |
| `--md-ref-size-space-4` `--md-ref-size-stroke-2` `--md-ref-size-stroke-4` | measured, measured, measured | 2–4px hairlines vs 4px space | keep distinct |  | Stroke width is not spacing. |  |
| `--md-ref-size-radius-8` `--md-ref-size-space-8` | measured, measured | 8px radius vs 8px space | keep distinct |  | Chip radius vs chip gap. |  |
| `--md-ref-size-control-40` `--md-ref-size-space-32` | measured, measured | control height vs section space | keep distinct |  | Different roles: tap target vs layout gap. |  |

## Accessibility Remap Decisions

| Decision ID | Authored value (ref token) | Authored contrast | Accessible value (ref token) | Accessible contrast | Affected sys/comp tokens | Rationale | Confirmed by |
|---|---|---|---|---|---|---|---|

No authored Figma values were available. Helper captions on cream (`--md-ref-color-neutral-25` on `--md-ref-color-neutral-98`) look secondary in screenshots; do not remap until a designer confirms a contrast requirement.

## Token Recalibration

| Token | Current value (provenance) | Authoritative value (source) | Delta | Recommendation | Developer decision | Follow-up |
|---|---|---|---|---|---|---|

## Native Unit And Source Mapping

| Canonical token | Native source token/resource | Platform/unit | Source file | Evidence screen/capture | Mapping or conversion note |
|---|---|---|---|---|---|

Not applicable. Sources are web screenshots plus a web prototype.

## Required Audit

- No component token references a reference token directly.
- No system token name includes component anatomy.
- No reference token name includes semantic roles.
- Reference color steps follow `100` lightest to `0` darkest.
- Near reference colors and numbers have a designer-confirmed merge or keep-distinct decision (`Decision` and `Confirmed by` filled) that records the provenances; a suggested action alone does not pass, and pairs involving an `authored` value default to keep distinct.
- Accessibility remaps keep the authored value as a `ref` token and carry an `a11y-remap` record; the shipped `sys` mapping points at the accessible value.
- Every background-like system color has a matching foreground pair.
- When `## Naming Order` records an order, every token name follows it (`audit_tokens.mjs` reports out-of-order names as issues).
- Under an order that puts `state` last, a token with state variants names its default state explicitly (`…-default`), so no name is both a token and a group once exported as Figma Variables or DTCG paths.
- For vibe-coded projects, values found only in unused CSS, demo-only components, dead code, or blocked captures are not promoted to tokens unless a keep decision is recorded in `DESIGN_EVIDENCE_MAP.md`.
- For native app projects, values found only in source-only views, unused previews, blocked captures, or unverified resources are not promoted to tokens unless a keep decision is recorded in `DESIGN_EVIDENCE_MAP.md`.
