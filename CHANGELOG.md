# Changelog

All notable changes to this package are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the package uses
[Semantic Versioning](https://semver.org/).

## [0.1.0] - 2026-11-23

### Added

- `EmojiPicker`: a search field, a skin tone button, a tablist of recents and the nine emoji groups, a virtualized
  grid and a preview of the active emoji's name, in Contract alone (no native code).
- Search by name and emojibase keywords: every query word must start a word of the emoji's, names that start with
  the query come first, and `:`, `,` and `_` read as spaces.
- Skin tones: six swatches (default and five tones) in a `radiogroup`; emoji with skins are drawn in the chosen tone.
- Recents kept by the app in a root `persist` state (Exact's core store), with `addRecent` to add a pick. Recents keep
  each emoji's default form, so they follow the current tone.
- Keyboard navigation: arrows by cell and row (Left and Right swapped right to left), Page Up and Page Down by four
  rows, Home and End, Enter (and Space on the grid) to pick, Escape to leave the grid and then clear the search. The
  search field names the active cell with `aria-activedescendant`.
- Accessibility: a `combobox` search field, a `grid` of labelled `gridcell` buttons with `aria-selected`, a labelled
  `tablist`, a `radiogroup` of tones, 44-point targets and `status` regions for loading and empty states.
- Reduced motion: the swatches' fade-in is off when the person asks for it.
- Light and dark through platform colour roles; right-to-left layout through rows and logical alignment.
- Every word from the app (`EmojiStrings`); the package has none of its own.
- The records `Emoji`, `EmojiData`, `EmojiPick`, `EmojiStrings` and `EmojiRow`, and the Contract functions
  `addRecent`, `withTone`, `queryWords`, `searchEmoji`, `recentEmoji`, `groupEmoji`, `shownEmoji`, `emojiRows`,
  `moveCell`, `emojiTabs`, `recentsTab`, `tabGlyph`, `groupLabel`, `toneSwatch` and `toneLabel`.
- `exact-emoji/data` for `app.ts`: `emojiData` (emoji up to Emoji 15.0 by default), `searchEmoji`, `queryWords`,
  `withTone`, `addRecent`, `EMOJI_GROUPS`, `DEFAULT_MAX_VERSION` and `DEFAULT_RECENTS_LIMIT`, with types.
- The emoji table: emojibase-data 18.0.0 (MIT), English, trimmed by `tools/build-data.mjs` to 1,923 emoji in
  142 KB (1,870 up to Emoji 15.0). The script rebuilds it for another emojibase locale.
- `example/`: an Exact app with English and Arabic strings and ten Contract tests.

### Verification

Built and tested against `expo/exact` main at `82be4bdc`.

- Package: `bun test` (15 tests, 100% of `data/` lines).
- Web: `bun exact.mjs verify` in `example/`: 10 of 10 tests pass, `check` clean at 390x844 and 1280x900 in light and
  dark, the accessibility tree clean, reload clean, nothing spills at the largest text size.
