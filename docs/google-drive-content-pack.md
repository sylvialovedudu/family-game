# Family game — Google Drive content pack (brief for Gemini)

Use this document when you want an AI (e.g. Gemini) to help **design, reorganize, or validate** your Google Drive folders and spreadsheet for importing questions into the **家庭遊戲** app.

The app runs in the browser. Questions are stored **on that computer only** (not on Drive at play time). Drive is the **authoring / backup / sharing** layer; a future import step will copy files into the app.

---

## Your goal

- **One Google Drive folder per game** (3 games total).
- Inside each folder:
  - **One spreadsheet** (Google Sheet preferred) listing every question.
  - **Image files** for picture games (JPEG/PNG).
  - **MP3 files** for the song game.
- Each question row links to **exactly one media file** and **at most one hint** (提示).

---

## The three games

| Folder name (suggested) | `kind` in sheet | What players guess |
|-------------------------|-----------------|---------------------|
| `猜-TVB-劇集` | `tvb` | TV drama title from photo |
| `猜-舊時香港` | `hongkong` | Place in old Hong Kong from photo |
| `猜-歌曲` | `song` | Song title (+ artist) from audio clip |

Keep **one game per folder**. Do not mix `kind` values in one sheet unless you add a `kind` column and strict rules (separate folders is simpler).

---

## Recommended folder layout (per game)

### Picture games (TVB + 舊時香港)

```text
猜-TVB-劇集/
  questions          ← Google Sheet (see columns below)
  media/
    tvb-001.jpg
    tvb-002.jpg
    ...
```

```text
猜-舊時香港/
  questions
  media/
    hk-001.jpg
    ...
```

### Song game

```text
猜-歌曲/
  questions
  audio/
    song-001.mp3
    song-002.mp3
    ...
```

**Rules**

- Use subfolders `media/` (images) or `audio/` (songs) so filenames stay short.
- No spaces in filenames if possible (use `-` or `_`). Example: `刑警旺角.jpg` → `xingjing-wangjiao.jpg` **or** keep Chinese in filename if everyone agrees — but then the sheet must match **exactly**.
- One file = one question.

---

## Spreadsheet columns

### TVB (`kind = tvb`)

| Column | Required | Example | Notes |
|--------|----------|---------|--------|
| `id` | optional | `tvb-001` | Stable ID for updates; if empty, app can generate on import |
| `kind` | yes | `tvb` | Always `tvb` in this folder |
| `answer` | yes | `刑事偵緝檔案` | 劇名 (canonical answer) |
| `hint` | no | `1995 年播映` | **At most one** hint; leave blank if none |
| `media_file` | yes | `media/tvb-001.jpg` | Path **relative to this game folder** |

### 舊時香港 (`kind = hongkong`)

| Column | Required | Example | Notes |
|--------|----------|---------|--------|
| `id` | optional | `hk-001` | |
| `kind` | yes | `hongkong` | |
| `answer` | yes | `九龍城寨` | 地名 |
| `hint` | no | `已拆卸` | At most one |
| `media_file` | yes | `media/hk-001.jpg` | |

### 歌曲 (`kind = song`)

| Column | Required | Example | Notes |
|--------|----------|---------|--------|
| `id` | optional | `song-001` | |
| `kind` | yes | `song` | |
| `title` | yes | `喜歡你` | 歌名 |
| `artist` | yes | `陳百強` | 歌手 |
| `decade` | yes | `1980` | One of: `1960`, `1970`, `1980`, `1990`, `2000`, `2010` |
| `hint` | no | `粵語經典` | At most one |
| `media_file` | yes | `audio/song-001.mp3` | MP3 only |

**Do not use** multiple hint columns (`hint_1`, `hint_2`, …). The app only supports **one hint per question**.

---

## Example rows (copy into Sheet)

**TVB**

| id | kind | answer | hint | media_file |
|----|------|--------|------|------------|
| tvb-001 | tvb | 示例劇名 | 可選提示 | media/tvb-001.jpg |

**舊時香港**

| id | kind | answer | hint | media_file |
|----|------|--------|------|------------|
| hk-001 | hongkong | 示例地點 | | media/hk-001.jpg |

**歌曲**

| id | kind | title | artist | decade | hint | media_file |
|----|------|-------|--------|--------|------|------------|
| song-001 | song | 示例歌名 | 示例歌手 | 1980 | | audio/song-001.mp3 |

---

## Validation checklist (ask Gemini to verify)

For **each game folder**, confirm:

1. Every row in `questions` has a **non-empty** `media_file`.
2. Every `media_file` path points to a file that **exists** in that folder.
3. No duplicate `id` (if `id` is used).
4. Picture games: every row has `answer`; no `title`/`artist` needed.
5. Song game: every row has `title`, `artist`, `decade`; `decade` is in the allowed list.
6. **At most one** non-empty hint per row.
7. Image types: `.jpg`, `.jpeg`, `.png`, `.webp` (recommend `.jpg`).
8. Audio: `.mp3` (or note other formats if you standardize later).
9. File size reasonable for family use (e.g. images &lt; 2–5 MB, audio clips 30s–90s).

---

## Optional: naming files after the answer

Some families name files like `春光乍洩.jpg` and put the same text in `answer`. That works if:

- Filenames are unique within the folder.
- Sheet `media_file` still matches real filename (or use `media/春光乍洩.jpg`).

Gemini can propose a **consistent convention** (numeric `tvb-001` vs descriptive Chinese names). Numeric IDs are easier for batch fixes.

---

## Sharing on Google Drive

- Share each game folder with family who **edit** content (Sheet + upload files).
- Editors need permission to add files to `media/` or `audio/`.
- The host computer that runs **家庭遊戲** will later **import** a copy (download folder / zip, or future “Connect Google Drive”) — playing the game does **not** require live access to Drive.

---

## What to ask Gemini (prompt ideas)

Paste this whole file, then add one of:

1. **“Review my folder structure”** — I will describe or list what I have; check against this spec and list errors.
2. **“Generate a blank Google Sheet template”** — column headers + 3 example rows per game.
3. **“Rename plan”** — I have files named `IMG_1234.jpg` and answers in a list; propose `id`, filenames, and sheet rows.
4. **“Merge / split”** — I have one big folder; propose three game folders and how to move files.
5. **“CSV export”** — remind me to use UTF-8 and comma delimiter when exporting from Google Sheets for import tools.

---

## Current app facts (do not contradict)

- **Hints:** 1 per question only.
- **Storage:** Browser local storage on the host machine; import copies media in.
- **Games:** `tvb`, `hongkong`, `song` — same as `kind` column.
- **Team settings / play UI** are separate from Drive; this pack is only **題庫** content.

---

## Not in scope yet (for Gemini planning only)

- Automatic sync from Drive while playing.
- Embedding images inside the spreadsheet cells (discouraged; use `media_file` + files).
- More than one media file per question.

---

*Last aligned with Family game repo: 2026-12-05. Update this file if import columns change.*