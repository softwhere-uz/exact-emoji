# Changelog

All notable changes to this package are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the package uses
[Semantic Versioning](https://semver.org/).

## [0.1.0] - unreleased

### Added

- `EmojiPicker`: a search field, a skin tone button, a tablist of recents and the nine emoji groups, a virtualized
  grid and a preview of the active emoji's name, in Contract alone (no native code).
- Search by name and emojibase keywords: every query word must start a word of the emoji's, names that start with
  the query come first, and punctuation reads as spaces (`:thumbs_up:`, `T-shirt`).
- Skin tones: six swatches (default and five tones) in a `radiogroup`; emoji with skins are drawn in the chosen tone.
- Recents kept by the app in a root `persist` state (Exact's core store), with `addRecent` to add a pick. Recents keep
  each emoji's default form, so they follow the current tone.
- Columns that fit the picker's measured width (4 to 10, one per 44 points) and follow rotation and resize.
- Keyboard navigation: arrows by cell and row (Left and Right swapped right to left), Page Up and Page Down by four
  rows, Home and End, Enter (and Space on the grid) to pick, Escape to leave the grid and then clear the search. The
  search field names the active cell with `aria-activedescendant`.
- Accessibility: a `combobox` search field, a `grid` of labelled `gridcell` buttons with `aria-selected`, a labelled
  `tablist`, a `radiogroup` of tones, cells and tones at least 44 points each way, and `status` regions for loading and empty states.
- Reduced motion: the swatches' fade-in is off when the person asks for it.
- Light and dark through platform colour roles; right-to-left layout through rows and logical alignment.
- Every word from the app (`EmojiStrings`); the package has none of its own.
- The records `Emoji`, `EmojiData`, `EmojiPick`, `EmojiStrings` and `EmojiRow`, and the Contract functions
  `addRecent`, `withTone`, `queryWords`, `searchEmoji`, `recentEmoji`, `groupEmoji`, `shownEmoji`, `fitColumns`, `emojiRows`,
  `moveCell`, `emojiTabs`, `recentsTab`, `tabGlyph`, `groupLabel`, `toneSwatch` and `toneLabel`.
- `exact-emoji/data` for `app.ts`: `emojiData` (emoji up to Emoji 15.0 by default), `searchEmoji`, `queryWords`,
  `withTone`, `addRecent`, `EMOJI_GROUPS`, `DEFAULT_MAX_VERSION` and `DEFAULT_RECENTS_LIMIT`, with types.
- The emoji table: emojibase-data 18.0.0 (MIT), English, trimmed by `tools/build-data.mjs` to 1,923 emoji in
  142 KB (1,870 up to Emoji 15.0). The script rebuilds it for another emojibase locale.
- Escape with nothing to leave or clear is left to the app, so a dialog around the picker still closes.
- `example/`: an Exact app with English and Arabic strings and eleven Contract tests.

### Verification

Built and tested against `expo/exact` main at `82be4bdc`.

- Package: `bun test`, 16 tests.
- Web: `bun exact.mjs verify` in `example/` ends in `verify: clean`: 11 of 11 tests, `check` and the accessibility
  tree clean at 390x844 and 1280x900 in light and dark, reload clean, nothing spills at the largest text size. The
  separate `contract verify` step exits 101 on this commit (Exact's own `contract-difftest` crate does not compile).
  Right to left was also looked at in Chrome; the agent's right-to-left screenshot is drawn shifted on this commit,
  though its layout is right.
- Linux: the host builds, and 11 of 11 tests pass headless.
- Android: API 35 emulator (x86_64), 8 of 8 tests that run at the phone's size, twice over. An earlier run failed
  "recents and the tone survive a relaunch" once, and did not repeat.
- iOS: compiled for the simulator on Linux (before the last changes: Escape and the combobox attributes in the picker, word splitting in `data/index.js`), not run.
- macOS and Windows: not built or run.
