# Changelog

All notable changes to this package are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the package uses
[Semantic Versioning](https://semver.org/).

## [0.1.0] - 2026-12-05

The first npm release. Verified with the example on Exact `f7788c9e6` (2026-12-04), with no change to the package:

- iOS: run on an iPhone 12 (iOS 27.2.1): picks, a tone, search, and recents and the tone kept across a relaunch.
- Android: run on an API 35 emulator (x86_64), driven by hand: a pick, a tone, and recents and the tone kept across a relaunch.
- Web: `bun exact.mjs verify` clean, 11 of 11 tests. Linux: 11 of 11 tests headless.
- macOS and Windows: not built, not run.
- `bun test`: 16 pass.

The README gained screenshots from iPhone, Android, the web and Linux.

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

Built and tested against `expo/exact` main at `e2a98fb3` (first made on `82be4bdc`; the move needed no change to the
package or the example's Contract).

- Package: `bun test`, 16 tests.
- Web: `bun exact.mjs verify` in `example/` ends in `verify: clean`: 11 of 11 tests, `check` and the accessibility
  tree clean at 390x844 and 1280x900 in light and dark, reload clean, nothing spills at the largest text size, and
  the `contract verify` step now runs to the end with no findings. The agent's right-to-left screenshot is still drawn
  shifted on this commit, though `check` finds nothing out of place at that test's end.
- Linux: the host builds, and 11 of 11 tests pass headless.
- Android: API 35 emulator (x86_64), 11 of 11 tests headless on the second of two runs; the first failed "recents and
  the tone survive a relaunch" (both read empty after the relaunch), as once before on `82be4bdc`. The app itself, driven
  across separate launches, kept recents and the tone each time. Light, dark, Arabic in light and dark, landscape, a
  tone, a pick and a search were looked at in screenshots.
- iOS: compiled for the simulator on Linux, not run.
- macOS and Windows: not built or run.
