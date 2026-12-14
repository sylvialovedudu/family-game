# Dialog

## Purpose

Centered in-game overlay for settings and help. Coral header, cream body, chunky brown outline, shadow over the striped table.

## Evidence

| Evidence ID | Source | Region | Notes |
|---|---|---|---|
| EV-01 | SRC-GCG-01 | Header | Coral slab, white title, white close |
| EV-03 | SRC-GCG-01, SRC-GCG-02 | Frame | Cream body, ~20px corners, ~4px outline, shadow |
| EV-02 | SRC-GCG-01 | Tabs | Optional attached tab strip under header |
| EV-07 | SRC-GCG-02 | Body | Scrollable article |

## Component Fingerprint

| Dimension | Description |
|---|---|
| Purpose / behavior / composition role | Modal overlay for configuration and reading |
| Anatomy | Header (title + close), optional tabs, body, optional footer actions |
| Variants / states / modes | List settings; help article; other tabs not captured |
| Token contract summary | Header uses primary; body uses surface; outline and raised shadow |
| Layout / density | Narrow centered column (~360–400px) on desktop game view |
| Visual reference | `assets/component-review/gachago-kuji-list-modal.png` |
| Native platform mapping | n/a |
| Similar components reviewed | Family game panel — out-of-scope, not listed as a merge candidate in inventory status |

## Anatomy

1. Header bar (primary fill, title, close icon-button)
2. Optional tabs (flush to header)
3. Body surface (cream, padded)
4. Optional footer (secondary + primary)
5. Outline + shadow + optional floor reflection

## Variants

- Settings (tabs + list + footer)
- Help (title + article, no footer buttons in the shot)

## States

| State | Observation |
|---|---|
| Default | Open overlay |
| Hover | Applies to inner rows, not the frame |
| Pressed | not applicable |
| Focus-visible | not applicable |
| Disabled | not applicable |
| Selected / active | Tab selection inside |
| Loading | not applicable |
| Error | not applicable |

## Token Contract

| Component token | Maps to system token | Purpose | State / mode |
|---|---|---|---|
| `--md-comp-dialog-color-header-container-default` | `--md-sys-color-primary` | Header fill | default |
| `--md-comp-dialog-color-header-label-default` | `--md-sys-color-on-primary` | Header title | default |
| `--md-comp-dialog-color-body-container-default` | `--md-sys-color-surface` | Body fill | default |
| `--md-comp-dialog-color-body-label-default` | `--md-sys-color-on-surface` | Body text | default |
| `--md-comp-dialog-color-scrim-container-default` | `--md-sys-color-background` | Playfield remains visible | default |
| `--md-comp-dialog-color-border-default` | `--md-sys-color-outline` | Frame stroke | default |
| `--md-comp-dialog-size-corner-default` | `--md-sys-size-radius-lg` | Corner | default |
| `--md-comp-dialog-size-stroke-default` | `--md-sys-size-stroke-lg` | Outline width | default |
| `--md-comp-dialog-size-padding-default` | `--md-sys-size-space-xl` | Body padding | default |
| `--md-comp-dialog-shadow-container-default` | `--md-sys-shadow-raised` | Elevation | default |
| `--md-comp-dialog-size-title-default` | `--md-sys-size-type-headline` | Header type | default |

## Layout Rules

Center on the playfield. Header is full width of the dialog. Tabs share the header width. Footer actions sit in a two-column pair with a gap of `--md-sys-size-space-md`. Do not add a dark 40% black scrim unless a later source shows it — the game table stays visible and only slightly contrasted.

## Content Rules

Header titles are short (設定, 說明). Body may scroll; faded last line in SRC-GCG-02 is overflow, not a footer gradient component.

## Accessibility Rules

Close must be a named button (關閉). Title in the header is the accessible name of the dialog. Keep white-on-coral contrast for the header.

## Do / Don't

- Do keep the coral header as a full-width slab.
- Do keep the playfield visible behind the outline.
- Don't use Family game ticket-shadow panels as the dialog.
- Don't add blur, gradients, or a top drag handle.

## Implementation Notes

Family game has no equivalent modal; its `.panel` is an in-page card. Do not reuse those styles.
