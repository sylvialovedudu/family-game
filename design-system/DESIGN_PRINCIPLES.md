# Design Principles

Write exactly 5-7 principles extracted from the references.

Each principle must include:

- observed evidence
- implementation rule
- do / don't guidance

| # | Principle | Evidence | Implementation rule | Do | Don't |
|---|---|---|---|---|---|
| 1 | Paper over glass | EV-03, EV-08: cream `#f6f3ec` dialogs and `#f5f1e8` marketing canvas, chunky brown outlines, no blur | Every major surface is warm paper with a brown outline. Overlay dialogs sit on the playfield, not on a dim glass scrim. | Use `--md-sys-color-surface` and `--md-sys-color-outline`. | Do not add glassmorphism, dark modal scrims, or cool gray cards. |
| 2 | Coral does the talking | EV-01, EV-05, EV-06: headers, 確定, PRO pill share one coral | One saturated coral is the only primary action and chrome accent. Secondary actions stay white/outline. | Map primary fill to `--md-sys-color-primary` and on-color to white. | Do not tint the whole UI coral or invent extra reds for each screen. |
| 3 | Attached chrome, not floating widgets | EV-02: mustard selected tab is welded under the coral header; EV-04: list rows share one cream panel | Tabs, titles, and lists compose inside one outlined dialog. Selected pieces change fill, they do not lift off. | Keep tab bars flush to the header; keep rows divider-separated. | Do not turn each row into its own card or float tabs as detached pills inside the dialog. |
| 4 | Playful outline weight | EV-03, EV-06, EV-08: 3–4px brown strokes on dialogs, HUD circles, and catalog rows | Stroke is a character device. Prefer `--md-sys-size-stroke-lg` on shells and `--md-sys-size-stroke-sm` on inner chips. | Draw shells with visible brown lines and full-round dots. | Do not replace outlines with hairline gray borders or Material elevation-only cards. |
| 5 | Compact CJK density | EV-04, EV-07: tight list rows, 12–16px type, long Traditional Chinese body with generous line-height only in articles | Operational lists stay dense. Reading surfaces gain line-height, not horizontal padding. | Use `--md-sys-size-type-body` and `--md-sys-size-line-ui` in lists; `--md-sys-size-line-body` in help copy. | Do not inflate padding to look “premium” or switch to Latin-first display serifs for UI labels. |
| 6 | Mascot geometry | EV-06, EV-08: round HUD buttons, round status dots, round mascot, pill PRO/NEW | Circles and stadium pills mark people, status, and badges. Rectangles with 12–20px corners mark actions and dialogs. | Use `--md-sys-size-radius-full` for dots/pills and `--md-sys-size-radius-md` for buttons. | Do not squircle everything or use sharp 2px corners. |
| 7 | Two products, one extraction | EV-10, EV-11: Family game is serif, ticket-shadow, 68px controls; GACHAGO is rounded gothic, coral, compact | This package encodes GACHAGO. Family game remains a captured prototype, not a token source. | Follow GACHAGO evidence for tokens. | Do not average Family game cinnabar/serif into GACHAGO coral/rounded UI. |
