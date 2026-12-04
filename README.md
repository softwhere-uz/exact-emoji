# exact-emoji

An emoji picker for [Expo Exact](https://github.com/expo/exact), written in Contract alone, with no native code, for every Exact host: Android, iOS, macOS, the web, Windows and Linux (see [Platform support](#platform-support) for which have been run).

[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

The package has:

- **`EmojiPicker`**, a Contract component: a search field, a skin tone button, tabs for recents and the nine emoji groups, a virtualized grid and a preview of the active emoji's name.
- **`exact-emoji/data`**, for `app.ts`: the emoji table (emojibase, trimmed to 142 KB), plus the picker's search, tone and recents rules in JavaScript.

## Features

- **Tabs.** Recently used first, then smileys and emotion, people and body, animals and nature, food and drink, travel and places, activities, objects, symbols and flags. The picker opens on recents when there are any, else on smileys, and keeps that tab when the first pick fills recents.
- **Search.** Every word of the query must start a word of the emoji's name or of its emojibase keywords (`lol` finds 😂, `cat` finds 🐱 but not "scatter"). An emoji whose name starts with the whole query comes first. Punctuation counts as a space, so `:thumbs_up:`, `T-shirt` and `man's shoe` work. The tabs hide while a search is on.
- **Skin tones.** The tone button opens six swatches (default and five tones). Emoji that have skins are drawn in the chosen tone; the others stay as they are. Two-person emoji with mixed tones are not offered.
- **Recents.** Your app keeps them, in a root `state … persist` (Exact's core store: the page's `localStorage` on the web, `UserDefaults` on Apple, a file on Linux, and so on). `addRecent` puts the newest first, removes duplicates and caps the list. Recents keep each emoji's default form, so they follow the tone the person picks later.
- **Keyboard.** From the search field, Down or Page Down enters the grid. In the grid, the arrows move by a cell or a row (Left and Right swap in right-to-left layouts), Page Up and Page Down move by four rows, Home and End go to the first and last emoji, Enter picks, and Escape leaves the grid, then clears the search (with neither to do, it is left to your app). The grid is also a Tab stop of its own, where Space picks too. The tabs and the tone swatches use the host's own arrow keys.
- **Performance.** The grid is a virtualized `list`: only the rows on screen are built, not all 1,870 emoji. Scrolling has not been measured on a physical phone. Search and grouping are pure Contract `fn`s over the table already in memory, with no data-module round trip per keystroke.
- **Accessibility.** The search field is a `combobox` that names the active cell with `aria-activedescendant`. The grid is a `grid` of `row`s and `gridcell` buttons, each labelled with the emoji's CLDR name ("grinning face") and marking `aria-selected`. The tabs are a labelled `tablist` of `tab`s with `aria-selected`; the tones are a `radiogroup` of `radio`s with `aria-checked`. The cells, tone button and swatches are at least 44 points each way; the ten tabs are 44 points tall and share the picker's width (34 points each on a 390-point phone). The loading and empty texts are `status` regions. Two limits of Exact today: a virtualized list puts `list` and `listitem` elements between the `grid` and its `row`s, and Contract has no `aria-rowcount`, so a screen reader hears each row's place in the list instead.
- **Reduced motion.** The only motion is the swatches' 160 ms fade-in, and it is off when the person asks for reduced motion.
- **Light and dark.** Colours are platform roles (`-exact-secondary-fill`, `-exact-label`, `-exact-secondary-label`), so they follow the scheme.
- **Right to left.** The layout uses rows and `start`/`end` alignment only, so it mirrors with the app's language. Pass `rtl` so Left and Right swap with it.
- **No words of its own.** Every label, placeholder and hint comes from your `EmojiStrings`, typically one `t("…")` each. The only text from the package is the emoji's name from the table (English; see "Other languages" below).

## Platform support

Tested with the example on Exact `f7788c9e6` (`expo/exact` main, 2026-12-04):

| Platform | Status |
| --- | --- |
| iOS | **Run on an iPhone 12 (iOS 27.2.1)**, a development build made on Linux, driven through XCUITest: two picks wrote 😂😁 into the message and named the last one; the medium-dark tone redrew the people tab in that tone; a search for `cat` listed the cat faces; after the app was killed and relaunched, it opened on Recently used with both picks and kept the tone. |
| Android | **Run on an API 35 emulator (x86_64)**, driven by hand through adb: a pick wrote 😂 and named it; the tone swatches opened and the dark tone redrew the people tab; after a force-stop and relaunch the picker opened on Recently used with the pick and kept the tone. Exact's own `test android` was not run: from WSL it could not drive this emulator, which runs on the Windows side. |
| Web | Run: the example passes `bun exact.mjs verify` (11 tests, light and dark, two widths, accessibility tree, reload, relaunch, largest text size, `contract verify`). |
| Linux | Run headless: the host builds and the eleven tests pass. Not looked at in a desktop window. |
| macOS, Windows | Not built, not run. Nothing is specific to them. |

The package contains no native code, so the hosts that were not run use the same Contract as those that were.

| iPhone: a tone | iPhone: search | Android: a tone | Android: after a relaunch |
| --- | --- | --- | --- |
| <img src="docs/screenshots/ios-tone.png" width="200"> | <img src="docs/screenshots/ios-search.png" width="200"> | <img src="docs/screenshots/android-tone.png" width="200"> | <img src="docs/screenshots/android-relaunch.png" width="200"> |

| Web | Linux (headless, no colour emoji font) |
| --- | --- |
| <img src="docs/screenshots/web-tone.png" width="200"> | <img src="docs/screenshots/linux.png" width="200"> |

### Colour emoji fonts on Windows and Linux

The picker draws emoji as text, so how they look is up to the system's emoji font:

- **Android, iOS and macOS** ship a colour emoji font (Noto Color Emoji, Apple Color Emoji). Nothing to do.
- **Windows** draws them with Segoe UI Emoji. Windows 11 has colour glyphs up to Emoji 15.0; Windows 10 stops at Emoji 12 and draws flags as two letters (Windows has no flag glyphs at all). Lower `maxVersion` to 12 if you support Windows 10. The flags tab cannot be hidden in this version.
- **Linux** needs a colour emoji font installed, usually Noto Color Emoji (`fonts-noto-color-emoji` on Debian and Ubuntu, `google-noto-emoji-color-fonts` on Fedora, `noto-fonts-emoji` on Arch). Without it, emoji show as monochrome outlines or empty boxes. Exact's headless Linux and Windows drives draw in DejaVu Sans, so their screenshots show outlines rather than colour.
- **The web** uses the browser's and system's font, as above.

`emojiData()` keeps emoji up to Emoji 15.0 by default (`DEFAULT_MAX_VERSION`), which current systems draw (apart from the Windows cases above). Newer emoji would show as empty boxes ("tofu") on older systems.

## Compatibility

| exact-emoji | Exact |
| --- | --- |
| 0.1.0 | Built and tested against `expo/exact` main at `f7788c9e6` (December 2026). Written on `82be4bdc`; the moves to `e2a98fb3` and `f7788c9e6` needed no change to the package. |

Exact has no releases yet, so the package names the commit it was tested on.

## Installation

```sh
bun add exact-emoji
```

## Quick start

`app.ts` answers the picker's table:

```ts
import type { Answer, Result, Sources } from './app.contract.d.ts';
import { emojiData } from 'exact-emoji/data';

export const grants = '';

const sources: Sources = {
  emojiData: ([maxVersion]): Result<'emojiData'> => emojiData({ maxVersion }),
};
export const answer: Answer = (source, args, store, storage, native) => sources[source](args, store, storage, native);
```

`app.contract` keeps recents and the tone, and passes its words:

```contract
use EmojiPicker, EmojiData, EmojiPick, EmojiStrings, addRecent from "exact-emoji"

component Composer
  resource emoji = emojiData(15) as shape EmojiData
  state recents: string[] = [] persist
  state tone = 0 persist
  state draft = ""
  derive words = EmojiStrings(search=t("search"), searchPlaceholder=t("searchPlaceholder"), categories=t("categories"), grid=t("grid"), recents=t("recents"), smileys=t("smileys"), people=t("people"), nature=t("nature"), food=t("food"), travel=t("travel"), activities=t("activities"), objects=t("objects"), symbols=t("symbols"), flags=t("flags"), skinTone=t("skinTone"), tones=[t("toneDefault"), t("toneLight"), t("toneMediumLight"), t("toneMedium"), t("toneMediumDark"), t("toneDark")], noResults=t("noResults"), noRecents=t("noRecents"), loading=t("loading"))
  action picked(p: EmojiPick)
    recents = addRecent(recents, p.base, 24)
    draft = draft + p.emoji
  action setTone(next: number)
    tone = next
  view
    EmojiPicker(id="picker", data=emoji, loading=not current(emoji), recents=recents, tone=tone, strings=words, columns=0, height=320, rtl=(t("dir") == "rtl"), select=picked, toneChange=setTone)
```

`strings/en.json` holds the keys (`example/strings/en.json` has them all, and `example/strings/ar.json` an Arabic table laid out right to left).

## `EmojiPicker`

```contract
EmojiPicker(id, data, loading, recents, tone, strings, columns, height, rtl, select, toneChange)
```

### Props

| Prop | Type | What it is |
| --- | --- | --- |
| `id` | `string` | The prefix of every `testId` and cell id inside (`picker` gives `picker-search`, `picker-cell-0` …). The grid's list is always `emoji-grid`, because a scroll target must be a literal id, so put one picker on a screen. |
| `data` | `EmojiData` | `emojiData()`'s answer, held by your resource. |
| `loading` | `bool` | Shows `strings.loading` in the grid's place. Pass `not current(emoji)`. |
| `recents` | `string[]` | Your recent emoji (each pick's `base`), newest first. One the table lacks is skipped. |
| `tone` | `number` | The skin tone: 0 is the default (yellow), 1 to 5 are light to dark. |
| `strings` | `EmojiStrings` | Every word the picker shows or says (below). |
| `columns` | `number` | Cells per row, or `0` to fit the picker's own width: one per 44 points, from 4 to 10. They follow a rotation or resize. |
| `height` | `number` | The grid's height in points. The search, tabs and preview add about 150 points above and below it. |
| `rtl` | `bool` | `true` when your app lays out right to left, so Left and Right swap. The layout itself mirrors without it. |
| `select` | `action` | Hears an `EmojiPick` for every emoji picked, by tap, click, Enter or (on the grid) Space. |
| `toneChange` | `action` | Hears the new tone (a `number`, 0 to 5) when the person picks a swatch. Store it and pass it back as `tone`. |

### Events

| Event | Payload | When |
| --- | --- | --- |
| `select` | `EmojiPick` | An emoji is picked. The picker does not change `recents`: call `addRecent` in your action. |
| `toneChange` | `number` | A tone swatch is picked. The swatches close. |

### Test ids

With `id="picker"`: `picker` (the whole picker), `picker-search`, `picker-tone` (the tone button), `picker-tones` and `picker-tone-0` to `picker-tone-5`, `picker-tabs` and `picker-tab--1` (recents), `picker-tab-0` … `picker-tab-9` (by group number), `picker-gridbox` (the keyboard's grid), `picker-grid` (the list), `picker-row-<n>`, `picker-cell-<n>` (by place in what is shown), `picker-empty`, `picker-loading`, `picker-preview` and `picker-preview-name`.

## Records

| Shape | Fields |
| --- | --- |
| `Emoji` | `emoji` (default form), `name` (CLDR name), `group` (emojibase group number), `search` (lower-case words of the name and keywords, each after a space), `skins` (five single-tone forms, light to dark, or `[]`) |
| `EmojiData` | `source` (`"emojibase-data 18.0.0 (en)"`), `emojis: Emoji[]` |
| `EmojiPick` | `emoji` (as drawn, in the tone), `base` (default form: what recents keep), `name`, `group` |
| `EmojiStrings` | `search` (the field's label), `searchPlaceholder`, `categories` (the tablist's label), `grid` (the grid's label while searching), `recents`, `smileys`, `people`, `nature`, `food`, `travel`, `activities`, `objects`, `symbols`, `flags` (the tabs' and grid's labels), `skinTone` (the tone button's and swatches' label), `tones` (six names: default, light, medium-light, medium, medium-dark, dark), `noResults`, `noRecents` (the empty recents tab's hint), `loading` |
| `EmojiRow` | `id`, `start` (its first cell's place), `cells: Emoji[]`, `pad` (empty places in the last row): one row of the grid |

Group numbers are emojibase's: 0 smileys and emotion, 1 people and body, 3 animals and nature, 4 food and drink, 5 travel and places, 6 activities, 7 objects, 8 symbols, 9 flags. Recents is tab `-1`. Group 2 (skin tone and hair components) is not in the table.

## Contract functions

All are exported from `"exact-emoji"`, for an app that builds its own picker or shows recents elsewhere.

| Function | Returns |
| --- | --- |
| `addRecent(recents, emoji, limit)` | `string[]`: `emoji` first, its earlier copy dropped, at most `limit` |
| `withTone(e, tone)` | `string`: the emoji in tone 1 to 5, or as it is |
| `queryWords(q)` | `string[]`: a query's lower-case words |
| `searchEmoji(all, words)` | `Emoji[]`: the hits, names starting with the query first |
| `recentEmoji(all, recents)` | `Emoji[]`: the recents' emoji, newest first |
| `groupEmoji(all, group)` | `Emoji[]`: one group's emoji |
| `shownEmoji(all, recents, words, tab)` | `Emoji[]`: what the picker shows for a query and tab |
| `fitColumns(width)` | `number`: the columns a grid this wide fits, 4 to 10 |
| `emojiRows(pool, cols)` | `EmojiRow[]`: the grid's rows |
| `moveCell(key, at, n, cols, rtl)` | `number`: the cell a key moves to, or `-1` |
| `emojiTabs()`, `recentsTab()` | the tabs in order; `-1` |
| `tabGlyph(group)`, `groupLabel(strings, group)` | a tab's emoji and name |
| `toneSwatch(tone)`, `toneLabel(strings, tone)` | a tone's raised hand and name |

## `exact-emoji/data`

For `app.ts`. Every function is pure: no clock, network or storage.

| Export | What it is |
| --- | --- |
| `emojiData({ maxVersion? })` | The picker's `EmojiData`, emoji up to `maxVersion` (default `DEFAULT_MAX_VERSION`, 15), in emojibase order. The same frozen object is returned for the same version. |
| `searchEmoji(query, { maxVersion?, limit? })` | The same search as the picker's, for a `:smi` completion in a composer. An empty query finds nothing. |
| `queryWords(query)` | A query's words: lower case, split on anything that is not a letter, combining mark or digit. |
| `withTone(emoji, tone)` | The emoji in a tone, as the picker draws it. |
| `addRecent(recents, emoji, limit?)` | A new recents list (default limit `DEFAULT_RECENTS_LIMIT`, 24). |
| `EMOJI_GROUPS` | `{ smileys: 0, people: 1, nature: 3, food: 4, travel: 5, activities: 6, objects: 7, symbols: 8, flags: 9 }` |
| `DEFAULT_MAX_VERSION`, `DEFAULT_RECENTS_LIMIT` | `15`, `24` |

Types are in `data/index.d.ts`.

## Other languages

Emoji names and keywords come from emojibase's English table. emojibase has tables for about 30 languages. To ship another one, unpack `emojibase-data` and run:

```sh
bun tools/build-data.mjs ./package de
```

This rewrites `data/emojibase.js` with the German names and keywords (and changes the search tests' expectations, which are English). The Contract `queryWords` splits a query on spaces and common punctuation only, so check search with a language that writes other marks or no spaces. The picker's own words are always yours, through `EmojiStrings`.

## Example

`example/` is an Exact app that writes picked emoji into a message, keeps recents and the tone across launches, and has English and Arabic strings. From `example/`:

```sh
bun tools/pack-package.mjs   # after every edit to the package
bun exact.mjs test web       # the picker's tests
bun exact.mjs verify         # tests plus light and dark, two widths, accessibility, reload, large text
bun exact.mjs web            # a live URL
bun exact.mjs linux          # or android, ios: a host build
```

## License

MIT, © softwhere.uz. See [LICENSE](./LICENSE).

The emoji table in `data/emojibase.js` is derived from [emojibase-data](https://emojibase.dev) 18.0.0, MIT, © 2017-2019 Miles Johnson. Its licence is in [data/LICENSE-emojibase](./data/LICENSE-emojibase). emojibase takes the names and keywords from [Unicode CLDR](https://cldr.unicode.org), © Unicode, Inc., under the [Unicode License](https://www.unicode.org/license.txt).
