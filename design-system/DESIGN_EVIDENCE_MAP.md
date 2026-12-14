# Design Evidence Map

Use this file to trace design decisions back to source evidence.

## Source Inventory

Evidence tier ranks the source's authority: `1` production Figma/component library, `2` production screenshots, `3` native simulator/emulator/device captures, `4` rendered project UI, `5` native preview/screenshot-test captures, `6` prototype code, `7` descriptive prompt. When a new source's tier outranks the tiers behind existing decisions, run the Late-Arriving Authoritative Source Pass instead of treating it as supplementary evidence.

| Source ID | Type | Evidence tier | Path / URL / Node | Source fingerprint | Screen or state | Notes | Confidence |
|---|---|---|---|---|---|---|---|
| SRC-GCG-01 | image | 2 | design-system/assets/source-screenshots/gachago-kuji-list-modal.png | sha256:5686218c011557c90fedb3eda01bf04812c96a7be5114bac05531e4cb6b2825d | GACHAGO in-game dialog / 籤筒設定 / list tab selected / row hover | Production game UI. Primary source for dialog, tabs, list, buttons. | High |
| SRC-GCG-02 | image | 2 | design-system/assets/source-screenshots/gachago-help-modal.jpg | sha256:f853240efbfdd867db9c9df836a65023cacfdc1f08d6d4917a8ce602425669c3 | GACHAGO in-game dialog / 說明 / article body | Same dialog chrome; typography and long-form reading. | High |
| SRC-GCG-03 | image | 2 | design-system/assets/source-screenshots/gachago-marketing-home.jpg | sha256:66b9a57fd82dff3ccee047f50f27a82d661a827786cea2107cf2271789b59924 | gachago.com marketing catalog / desktop tall crop | Brand wordmark, chips, product rows, promo banners. JPEG is noisy. | Medium |
| SRC-FG-VIBE | vibe-project | 6 | /Users/sylvialeung/Family game | path:family-game#vite-react | Family game prototype workspace | Separate product. Captured as reference only; not mixed into GACHAGO tokens. | Low |
| SRC-FG-01 | rendered-project | 4 | http://127.0.0.1:5173/ | route:/ viewport:1440x900 state:home-default capture:design-system/assets/rendered-captures/family-game-home-default-1440x900.png cmd:vite --port 5173 | Family game home / default teams | Browser view rendered narrower than requested 1440. | Medium |
| SRC-FG-02 | rendered-project | 4 | http://127.0.0.1:5173/ | route:/ viewport:390x844 state:home-default capture:design-system/assets/rendered-captures/family-game-home-default-390x844.png cmd:vite --port 5173 | Family game home / mobile | Stacked host layout. | Medium |
| SRC-FG-03 | rendered-project | 4 | http://127.0.0.1:5173/ | route:/ viewport:390x844 state:library-empty capture:design-system/assets/rendered-captures/family-game-library-empty-390x844.png cmd:vite --port 5173 | Family game library / empty form | Empty question bank. | Medium |
| SRC-FG-04 | rendered-project | 4 | http://127.0.0.1:5173/ | route:/ viewport:768x1024 state:library-empty capture:design-system/assets/rendered-captures/family-game-library-empty-768x1024.png cmd:vite --port 5173 | Family game library / tablet | Same form, wider fields. | Medium |
| SRC-FG-CSS | project-code | 6 | src/styles/global.css | path:src/styles/global.css#tokens | Family game authored CSS variables | Authored prototype tokens. Classified contradictory vs GACHAGO. | Low |
| SRC-FG-BTN | project-code | 6 | src/components/Button.tsx | path:src/components/Button.tsx#Button | Family game Button variants | Used on rendered home/library. | Low |
| SRC-PROMPT | prompt | 7 | user chat 2026-12-05 | prompt:extract-from-gachago-screenshots-plus-family-game-capture | Request | User supplied GACHAGO screenshots and asked to capture Family game. | High |

## Source Duplicate Review

Use this table when two screenshots, graphic/brand exports, Figma nodes, routes, or other exports are exact duplicates or visually/functionally very close. Record the decision before counting both as separate evidence.

| Candidate source | Duplicate of | Match type | Fingerprint / normalized key | Suggested action | Developer decision | Rationale |
|---|---|---|---|---|---|---|
| SRC-GCG-02 | SRC-GCG-01 | near visual / same chrome | in-game coral dialog + striped table HUD | keep distinct |  | Shared HUD and dialog shell, different inner pattern (list vs article). Count chrome once; count body patterns separately after confirmation. |
| SRC-FG-02 | SRC-FG-01 | same route, different viewport | route:/ home-default | keep distinct |  | Responsive captures of the same screen; not pixel duplicates. |

## Vibe Project Scope Review

Use this table when the input is an AI-generated or vibe-coded project. Record whether project evidence is rendered, screenshot, storybook, token-used, component-used, demo-only, unused, dead-code, capture-blocked, auth-blocked, contradictory, or out-of-scope before it influences confidence.

| Source | Classification | Visible in rendered UI | Token/component used | Keep / ignore decision | Rationale |
|---|---|---|---|---|---|
| Family game home / library captures | rendered | yes | Button, panel, fields | ignore for GACHAGO token promotion | Different product character (serif display, ticket shadow, 68px controls). Keep as comparison only. |
| src/styles/global.css | contradictory | yes (Family game only) | `--color-cinnabar` `#c4452d` vs GACHAGO `#df5a47` | ignore | Authored Family game palette must not overwrite measured GACHAGO coral. |
| src/components/Button.tsx | component-used | yes | `.btn.primary` | ignore | Family game button is a similarity-review candidate, not a GACHAGO spec. |
| Storybook | unused | no | none | ignore | No Storybook in the repo. |
| Play / result screens | capture-blocked | no | PlayBits, Scoreboard | ignore | Empty question bank; play routes not reachable without user media. |

## Native App Project Review

| Source | Classification | Visible in native capture / screenshot / preview | Token / component / resource used | Keep / ignore decision | Rationale |
|---|---|---|---|---|---|

Not applicable.

## Route / State Manifest

| Route or story | Viewport | State | Render command | Screenshot path | Source files | Capture status | Keep / ignore | Notes |
|---|---|---|---|---|---|---|---|---|
| / home | 1440x900 | default / 2 teams | `node_modules/.bin/vite --host 127.0.0.1 --port 5173` | design-system/assets/rendered-captures/family-game-home-default-1440x900.png | App.tsx, HomeScreen.tsx, global.css | captured | ignore | Emulation did not fill 1440; layout still stacked. |
| / home | 390x844 | default / 2 teams | vite :5173 | design-system/assets/rendered-captures/family-game-home-default-390x844.png | HomeScreen.tsx | captured | ignore | Mobile host UI. |
| / library | 390x844 | empty form / TVB tab | click 匯入題目 | design-system/assets/rendered-captures/family-game-library-empty-390x844.png | LibraryScreen.tsx | captured | ignore | Empty state. |
| / library | 768x1024 | empty form | vite :5173 | design-system/assets/rendered-captures/family-game-library-empty-768x1024.png | LibraryScreen.tsx | captured | ignore | Tablet. |
| / picture play | 390x844 | in-round | n/a | — | PicturePlayScreen.tsx | capture-blocked | ignore | Needs imported questions. |
| / song play | 390x844 | in-round | n/a | — | SongPlayScreen.tsx | capture-blocked | ignore | Needs imported songs. |
| / results | 390x844 | scores | n/a | — | ResultScreen.tsx | capture-blocked | ignore | Needs a finished round. |

## Native Screen / State Manifest

| Platform | Screen or component | Source entrypoint | Device / viewport | State | Render/capture command | Screenshot path | Source files | Capture status | Keep / ignore | Notes |
|---|---|---|---|---|---|---|---|---|---|---|

Not applicable.

## Rendered UI Capture Attempts

| Capture ID | Route or story | Viewport | State | URL | Screenshot path | DOM/CSS inspected | Source files linked | Status | Confidence impact |
|---|---|---|---|---|---|---|---|---|---|
| CAP-FG-01 | / home | 1440x900 | default | http://127.0.0.1:5173/ | design-system/assets/rendered-captures/family-game-home-default-1440x900.png | yes: `--color-bg #f3eadc`, primary button `rgb(196,69,45)`, radius 16px, min-height 68px | global.css, Button.tsx, HomeScreen.tsx | captured | Confirms Family game is a different token set. |
| CAP-FG-02 | / home | 390x844 | default | http://127.0.0.1:5173/ | design-system/assets/rendered-captures/family-game-home-default-390x844.png | yes | HomeScreen.tsx | captured | Mobile stacking. |
| CAP-FG-03 | / library | 390x844 | empty | http://127.0.0.1:5173/ | design-system/assets/rendered-captures/family-game-library-empty-390x844.png | visual | LibraryScreen.tsx | captured | Empty + native file input. |
| CAP-FG-04 | / library | 768x1024 | empty | http://127.0.0.1:5173/ | design-system/assets/rendered-captures/family-game-library-empty-768x1024.png | visual | LibraryScreen.tsx | captured | Wider form. |
| CAP-FG-05 | / picture | — | in-round | http://127.0.0.1:5173/ | — | no | PicturePlayScreen.tsx | capture-blocked | No questions in local store. |

## Native UI Capture Attempts

| Capture ID | Platform | Screen/component | Device | OS/API | Orientation | State | Command | Screenshot path | Source files linked | Status | Confidence impact |
|---|---|---|---|---|---|---|---|---|---|---|---|

Not applicable.

## Evidence

| Evidence ID | Source ID | Region | Observed pattern | Design decision | Affected output | Confidence |
|---|---|---|---|---|---|---|
| EV-01 | SRC-GCG-01 | Dialog header band | Saturated coral bar, white title 籤筒設定, white close X, no extra iconography | Primary fill is coral; on-primary is white; dialog header is a solid primary slab | `--md-sys-color-primary`, dialog header tokens, primary-button | High |
| EV-02 | SRC-GCG-01 | Tab row under header | Selected 列表 sits on mustard yellow; siblings on white; brown labels; yellow tab tucks under the coral header | Tabs are attached, not floating chips; selected = secondary yellow | tabs (planned), `--md-sys-color-secondary` | High |
| EV-03 | SRC-GCG-01 | Modal body | Warm cream field, brown outline ~4px, large corner radius, drop shadow, faint floor reflection | Surface is paper cream, not pure white; dialog is outlined not glass | `--md-sys-color-surface`, dialog tokens | High |
| EV-04 | SRC-GCG-01 | List rows | Flat rows, dotted dividers, left status dots, right 5/5 counts, one row gray wash + cursor | Lists are not cards; hover is a full-row tint | list-row (planned), `--md-sys-color-surface-container-high` | High |
| EV-05 | SRC-GCG-01 | Footer actions | White 取消 with brown outline beside filled coral 確定; equal width; rounded rectangles | Primary + secondary pair; primary is filled coral | primary-button, secondary-button | High |
| EV-06 | SRC-GCG-01 | Game HUD | Diagonal mauve stripes, round peach icon buttons, coral PRO pill | Playfield is striped mauve; chrome is circular | `--md-sys-color-background`, icon-button (planned), badge (planned) | High |
| EV-07 | SRC-GCG-02 | Article stack | Bold brown title 大亂鬥, long brown body ~1.7 line-height, coral 主要特色, disc bullets | Help content is editorial inside the same dialog | help-article lockup (planned), `--md-sys-size-line-body` | High |
| EV-08 | SRC-GCG-03 | Catalog | Cream page, GACHAGO! wordmark + mascot, filter chips, outlined white product rows, NEW flag, dungeon/duel banners | Marketing uses outlined rows and pill filters on cream, not SaaS cards | product-card, chip, brand-wordmark, promo-banner | Medium |
| EV-09 | SRC-GCG-03 | Promo banners | Brick/cream Dungeon vs green checker Duel | Accent green is promotional, not a second primary | `--md-sys-color-tertiary` | Medium |
| EV-10 | CAP-FG-01 | Computed `.btn.primary` | Family game cinnabar `#c4452d`, 68px height, 16px radius, serif display | Do not merge Family game tokens into GACHAGO | vibe intake ignore, similarity review | High |
| EV-11 | SRC-PROMPT | User request | Extract from GACHAGO screenshots; capture Family game as reference | GACHAGO screenshots are the design-system source of truth | SESSION_STATE, principles | High |
