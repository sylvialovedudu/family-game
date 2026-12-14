# Primary Button

## Purpose

Commit the current overlay task. In GACHAGO this is 確定, 立即加入, and other high-emphasis CTAs.

## Evidence

| Evidence ID | Source | Region | Notes |
|---|---|---|---|
| EV-05 | SRC-GCG-01 | Dialog footer, 確定 | Filled coral, white label, brown outline, paired with 取消 |
| EV-01 | SRC-GCG-01 | Header uses the same coral | Primary is a product-wide fill, not button-only |
| EV-08 | SRC-GCG-03 | 立即加入 chip | Marketing CTA uses a filled colorful pill; treat as related, not this spec, until similarity is confirmed |

## Component Fingerprint

| Dimension | Description |
|---|---|
| Purpose / behavior / composition role | Primary commit control in dialogs and forms |
| Anatomy | Label only (no leading icon in the kuji footer) |
| Variants / states / modes | Default; hover/pressed not photographed; disabled not shown in GACHAGO |
| Token contract summary | Container, label, border, corner, height map to sys primary / on-primary / outline |
| Layout / density | ~40px tall, 16px horizontal padding, 12px radius, equal width with secondary in a footer pair |
| Visual reference | `assets/component-review/gachago-kuji-list-modal.png` footer |
| Native platform mapping | n/a |
| Similar components reviewed | Family game primary button — suggested keep distinct |

## Anatomy

1. Container (filled rounded rectangle)
2. Label (centered, bold CJK)
3. Optional outline (brown, 2px)

## Variants

- Default filled primary (extracted)
- Marketing pill CTA (planned, do not merge until review)

## States

| State | Observation |
|---|---|
| Default | Coral fill, white label |
| Hover | not applicable in screenshot; do not invent a glow |
| Pressed | not applicable |
| Focus-visible | not applicable; Family game ring is out-of-scope |
| Disabled | not applicable in GACHAGO shots |
| Selected / active | not applicable |
| Loading | not applicable |
| Error | not applicable |

## Token Contract

| Component token | Maps to system token | Purpose | State / mode |
|---|---|---|---|
| `--md-comp-button-color-primary-container-default` | `--md-sys-color-primary` | Fill | default |
| `--md-comp-button-color-primary-container-hovered` | `--md-sys-color-primary` | Fill | hovered (unobserved; same as default) |
| `--md-comp-button-color-primary-container-pressed` | `--md-sys-color-primary` | Fill | pressed (unobserved) |
| `--md-comp-button-color-primary-container-disabled` | `--md-sys-color-outline-variant` | Fill | disabled (inferred) |
| `--md-comp-button-color-primary-label-default` | `--md-sys-color-on-primary` | Label | default |
| `--md-comp-button-color-primary-label-disabled` | `--md-sys-color-on-surface` | Label | disabled |
| `--md-comp-button-color-primary-border-default` | `--md-sys-color-outline` | Outline | default |
| `--md-comp-button-size-primary-corner-default` | `--md-sys-size-radius-md` | Radius | default |
| `--md-comp-button-size-primary-padding-default` | `--md-sys-size-space-lg` | Inline padding | default |
| `--md-comp-button-size-primary-height-default` | `--md-sys-size-control` | Min height | default |
| `--md-comp-button-size-primary-label-default` | `--md-sys-size-type-title` | Type size | default |
| `--md-comp-button-size-primary-stroke-default` | `--md-sys-size-stroke-sm` | Outline width | default |

## Layout Rules

Place as the trailing control in a two-button footer. Buttons share width. Do not stretch a lonely primary to full dialog width unless a future source shows it (marketing 立即加入 is a chip, not this footer).

## Content Rules

Short CJK verbs: 確定, 儲存, 加入. One line. No emoji. No trailing ellipsis.

## Accessibility Rules

White on coral is the observed pair. Provide an accessible name matching the visible label. Do not rely on color alone when the pair sits next to 取消 — the fill vs outline already differs by structure.

## Do / Don't

- Do keep the brown outline so the button matches dialog chrome.
- Do keep compact height (~40px).
- Don't use Family game 68px cinnabar ticket buttons.
- Don't add drop shadows or gradients on the button face.

## Implementation Notes

Prototype Family game `.btn.primary` is contradictory (`#c4452d`, 4.25rem height). Ignore it when implementing GACHAGO-facing UI.
