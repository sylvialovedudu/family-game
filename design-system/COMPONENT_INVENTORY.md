# Component Inventory

Inventory repeated components and UI, graphic, layout, and typographic patterns from the references.

| Component | Seen in | Status | Priority | Fingerprint summary | Required tokens | Missing states / modes | Notes |
|---|---|---|---|---|---|---|---|
| primary-button | SRC-GCG-01 確定; SRC-GCG-03 立即加入 | extracted | P0 | Filled coral, white label, 12px corners, brown outline, ~40px height | color, size, stroke | hover/pressed inferred; loading not shown | Core action |
| secondary-button | SRC-GCG-01 取消 | planned | P0 | White fill, brown label and outline, paired with primary | color, size | hover not shown | Footer pair |
| dialog | SRC-GCG-01, SRC-GCG-02 | extracted | P0 | Coral header + cream body + 4px brown outline + shadow | color, size, shadow | focus trap not shown | In-game overlay |
| tabs | SRC-GCG-01 列表/紀錄/編輯/其他 | planned | P1 | Attached under header; selected mustard | color | overflow / scroll | Not floating chips |
| list-row | SRC-GCG-01 omikuji rows | planned | P1 | Dot + label + count; hover wash | color | selected vs hover | Flat, not card |
| icon-button | SRC-GCG-01 HUD circles, close | planned | P1 | Circular peach/coral controls | color, radius-full | disabled | Close is inverse on primary |
| chip | SRC-GCG-03 filters | planned | P2 | Pill on cream; selected filled | color | hover | Distinct from tabs |
| badge | SRC-GCG-01 PRO; SRC-GCG-03 NEW | planned | P2 | Small coral/red pill | color | — | Display-only |
| product-card | SRC-GCG-03 catalog rows | planned | P2 | Outlined white row + illustration | color, radius | hover | Two-column grid |
| promo-banner | SRC-GCG-03 Dungeon / Duel | planned | P2 | Illustrated campaign tiles | color | — | Graphic |
| brand-wordmark | SRC-GCG-03 | planned | P2 | Mascot + GACHAGO! | font, color | — | Typographic lockup |
| help-article | SRC-GCG-02 | planned | P1 | Title / body / coral H2 / bullets | type, color | — | Typographic lockup |
| text-field | SRC-FG-03 | out-of-scope | — | Family game only | — | — | Not in GACHAGO shots |
| family-game-panel | SRC-FG-01 | out-of-scope | — | Ticket shadow serif panel | — | — | Contradictory prototype |

Status values: `extracted`, `planned`, `blocked`, `out-of-scope`.

## Component Similarity Review

Use this table when a newly observed component is visually, structurally, behaviorally, or compositionally close to an existing component. Write the suggested action during extraction and leave `Developer decision` empty: it is filled only after a designer confirms, on the review page (`docs/design-system/review.html`) or in the conversation. Do not create another component spec for a row that is still waiting.

| New candidate | Similar existing component | Visual reference | Similarity reason | Suggested action | Developer decision (`merge` / `make variant` / `keep distinct` / `blocked`) | Rationale / owner |
|---|---|---|---|---|---|---|
| Family game primary button (儲存題目 / 開始) | GACHAGO primary-button (確定) | ![Candidate](assets/component-review/family-game-home-default-390x844.png#xywh=percent:8,78,70,8) ![Existing](assets/component-review/gachago-kuji-list-modal.png#xywh=percent:52,78,14,8) | Both are filled red action buttons with light labels | keep distinct |  | Family game is taller (68px), cinnabar `#c4452d`, no brown outline; GACHAGO is compact coral with outline. Different products. |
| GACHAGO filter chip (全部 / 立即加入) | GACHAGO tabs (列表) | ![Candidate](assets/component-review/gachago-marketing-home.jpg#xywh=percent:8,18,55,4) ![Existing](assets/component-review/gachago-kuji-list-modal.png#xywh=percent:34,15,32,6) | Both are mutually exclusive text selectors | keep distinct |  | Tabs are attached under a coral header; chips float on the marketing canvas and include filled CTA pills. |
| GACHAGO product-card row | GACHAGO list-row | ![Candidate](assets/component-review/gachago-marketing-home.jpg#xywh=percent:8,24,84,6) ![Existing](assets/component-review/gachago-kuji-list-modal.png#xywh=percent:36,38,30,8) | Both are horizontal item rows with a leading mark | keep distinct |  | Catalog rows are outlined cards with illustration; omikuji rows are flush list lines with dots. |
