# Design Elements

## Color System

| Role | Recommended value | Usage | Evidence / rationale |
|---|---|---|---|
| Primary / coral | `--md-ref-color-coral-46` `#df5a47` | Dialog headers, confirm, PRO | EV-01, EV-05 |
| On primary | `--md-ref-color-neutral-100` | Title, close, confirm label | EV-01 |
| Secondary / mustard | `--md-ref-color-yellow-70` `#f1ca4b` | Selected tab | EV-02 |
| Tertiary / green | `--md-ref-color-green-40` `#53a068` | Duel banner | EV-09 |
| Surface | `--md-ref-color-neutral-98` `#f6f3ec` | Dialog body, help article | EV-03 |
| Canvas (marketing) | `--md-ref-color-neutral-96` `#f5f1e8` | Catalog page | EV-08 |
| Playfield | `--md-ref-color-neutral-35` `#a9928a` plus `--md-ref-color-neutral-40` stripe | In-game backdrop | EV-06 |
| Ink | `--md-ref-color-neutral-12` `#6c564b` | Titles, list labels, body | EV-04, EV-07 |
| Muted ink | `--md-ref-color-neutral-25` `#8f7b70` | Helper captions, counts | EV-04 |
| Outline | `--md-ref-color-neutral-15` `#70554a` | Dialog and button stroke | EV-03 |
| Hover wash | `--md-ref-color-neutral-94` `#eae7e0` | List row hover | EV-04 |
| Status dots | red / orange / yellow / blue / green / pink as data colors, not semantic UI | Omikuji ranks | EV-04; keep as planned data tokens, not mixed into primary |

Document palette families with `100` as the lightest step and `0` as the darkest step. Note any close colors that need a merge/keep-distinct decision in `TOKEN_ARCHITECTURE.md`.

## Typography

| Role | Font / weight / size guidance | Usage | Evidence / rationale |
|---|---|---|---|
| UI sans | Rounded gothic CJK; fallback `--md-ref-font-sans` | All chrome | EV-01–EV-08; no licensed webfont in sources |
| Regular | 400 | Body, helper, counts | EV-07 |
| Bold | 700 | Dialog titles, article H1/H2, confirm | EV-01, EV-07 |
| Label | 12px | Helper, counts, chip text | EV-04, EV-08 |
| Body | 14px / 1.7 in articles, 1.45 in lists | Help copy, list names | EV-07 |
| Title | 16px | Tabs, button labels | EV-02, EV-05 |
| Headline | 18px | Dialog header, section 主要特色 | EV-01, EV-07 |
| Display | 24px | Article title 大亂鬥 | EV-07 |
| Brand | 28px heavy rounded | GACHAGO! wordmark | EV-08 |

## Typographic Composition / Text Lockups

Document recurring text groupings separately from atomic typography. Include slot order, hierarchy, scale relationship, spacing, alignment, max line length, line-break behavior, color pairing, and language/script behavior.

| Pattern | Slots | Composition rule | Evidence / rationale | Component candidate |
|---|---|---|---|---|
| Dialog title | iconless title + close | Title centered or start-aligned in coral bar; close trailing | EV-01 | dialog |
| List row | status dot + name + count | Single line, name start, count end, tabular counts | EV-04 | list-row |
| Help article | title / body / section heading / bullets | Title 24px bold; body 14px 1.7; section heading coral; bullets disc | EV-07 | help-article |
| Product row | illustration + title + one-line blurb | Title brown bold; blurb muted; illustration 48–64px | EV-08 | product-card |
| Brand lockup | mascot + GACHAGO! | Centered, mascot above wordmark | EV-08 | brand-wordmark |

## Shape And Corners

| Role | Value | Usage | Evidence / rationale |
|---|---|---|---|
| Chip / small control | 8px | Filter chips | EV-08 |
| Button | 12px | 取消 / 確定 | EV-05 |
| Dialog / catalog row | 16–20px | Modal and product rows | EV-03, EV-08 |
| Pill / dot | 999px | PRO, NEW, status, HUD | EV-06, EV-08 |

## Spacing And Density

| Role | Value | Usage | Evidence / rationale |
|---|---|---|---|
| XS 4px | `--md-sys-size-space-xs` | Dot to label | EV-04 |
| SM 8px | `--md-sys-size-space-sm` | Chip gap | EV-08 |
| MD 12px | `--md-sys-size-space-md` | Button pair gap, tab gap | EV-02, EV-05 |
| LG 16px | `--md-sys-size-space-lg` | Dialog inset, row padding | EV-03 |
| XL 24px | `--md-sys-size-space-xl` | Article title to body | EV-07 |
| 2XL 32px | `--md-sys-size-space-2xl` | Catalog section gaps | EV-08 |
| Control height | 40px | Dialog buttons | EV-05 |

Record close spacing, sizing, type, radius, opacity, or motion values that need developer confirmation before becoming separate reference tokens.

## Elevation And Depth

| Role | Value | Usage | Evidence / rationale |
|---|---|---|---|
| Dialog shadow | `--md-sys-shadow-raised` | Modal over playfield | EV-03 |
| Floor reflection | soft fade under dialog | In-game only | EV-01 |
| Ticket offset | Family game only | Not in GACHAGO | EV-10; ignore |

## Iconography And Imagery

| Role | Guidance | Evidence / rationale |
|---|---|---|
| Status | Solid color dots, not icons, for ranks | EV-04 |
| HUD | Sticker-like circular buttons with simple glyphs | EV-06 |
| Catalog | Hand-drawn mascot and toy illustrations, thick outlines | EV-08 |
| Close | White × in header, not a trailing text button | EV-01 |
| Cursor | Large white pointer with brown outline (game overlay) | EV-01, EV-07 |
