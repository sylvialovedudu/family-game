# Page Composition Rules

Document how pages should be assembled from foundations and components.

## Viewport And App Shell

GACHAGO in-game UI is a full-bleed playfield (striped table, round HUD at edges, PRO at top-right). Dialogs center on that field. Marketing is a single cream column with a centered catalog, not an app chrome.

Family game uses a max-width host column with a brand topbar. That shell is out of scope for this package.

## Layout Rhythm

- In-game: playfield → centered dialog → header / optional tabs / body / optional footer.
- Marketing: wordmark → filter chips → stacked product rows → promo pair → utility footer.

Vertical rhythm is tight (12–16px) in dialogs and slightly looser (24–32px) on the catalog.

## Section Rules

Do not wrap every section in a card. A dialog is already one surface. Catalog items are individual outlined rows, not nested cards.

## Typographic Composition Rules

Document how recurring text lockups are placed within pages, graphics, cards, editorial surfaces, or marketing compositions. Include alignment, width, rhythm, relationship to media, and responsive wrapping.

- Help article: start-aligned, full dialog width, title then body then coral section heading then bullets.
- Brand lockup: centered above the catalog.
- Product row: illustration start, text stack middle, optional NEW badge end.

## Lists And Rows

Operational lists stay flat with dotted dividers. Hover tints the whole row. Do not insert chevrons unless a later source shows them.

## Cards And Surfaces

Outlined white rows appear on the marketing catalog only. In-game lists are not cards. Promo banners are illustrated tiles, not text cards.

## Navigation Regions

- In-game: round HUD buttons around the table; dialog tabs for inner navigation.
- Marketing: text chips for category; no persistent side nav.
- No bottom tab bar in the supplied shots.

## Responsive Behavior

Marketing screenshot is a tall desktop crop (~373px wide capture of a page). Do not invent a mobile nav. Family game stacking is not a GACHAGO breakpoint spec.

## Composition Patterns

| Pattern | Evidence | Layout rule | Components | Tokens |
|---|---|---|---|---|
| In-game settings overlay | SRC-GCG-01 | Center dialog; keep HUD visible | dialog, tabs, list-row, primary-button, secondary-button | surface, primary, outline |
| In-game help overlay | SRC-GCG-02 | Same dialog; body becomes article | dialog, help-article | surface, on-surface |
| Marketing catalog | SRC-GCG-03 | Centered column, chip row, stacked product rows, banner pair | brand-wordmark, chip, product-card, promo-banner | surface-variant, outline |
| Family game host home | SRC-FG-01 | Ignore for GACHAGO composition | out-of-scope | — |
