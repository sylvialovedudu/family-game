# Interaction States

Document global state behavior and token usage.

| State | Visual behavior | Required tokens | Accessibility notes |
|---|---|---|---|
| Default | Cream surfaces, coral primary, brown outline | `--md-sys-color-surface`, `--md-sys-color-primary` | Header title names the dialog |
| Hover | Full list row wash `#eae7e0`; cursor is a large outlined pointer in-game | `--md-sys-color-surface-container-high` | Hover is not the only selected indicator |
| Pressed | Not photographed | Keep fill; do not add scale bounce unless evidenced | — |
| Focus-visible | Not photographed in GACHAGO | Do not copy Family game double ring | Must still be implemented for keyboard; mark Low until designed |
| Disabled | Not photographed in GACHAGO | `--md-sys-opacity-disabled` inferred only | Family game uses opacity 0.45; treat as Low |
| Selected / active | Mustard tab; filled filter chip | `--md-sys-color-secondary` | Selected tab also changes fill, not just weight |
| Loading | Not shown | not applicable | — |
| Error | Not shown | not applicable | — |

## Motion

No scripted motion is visible in the stills besides the oversized game cursor. Default duration is `--md-sys-motion-instant`. Do not add modal spring, tab slide, or gradient shimmer. Honor `prefers-reduced-motion` by skipping any later animation.
