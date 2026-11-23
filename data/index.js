// exact-emoji/data: the emoji table for an app's data module (app.ts), and the
// same search, tone and recents rules the picker uses, for an app that wants
// them outside the picker (a ":smi" completion in a composer).
//
// The table is emojibase-data (MIT), trimmed by tools/build-data.mjs. Nothing
// here reads the clock, the network or storage: every function is pure.
import { rows, source } from './emojibase.js';

/** The groups, by the numbers `Emoji.group` carries (emojibase's). */
export const EMOJI_GROUPS = Object.freeze({
  smileys: 0,
  people: 1,
  nature: 3,
  food: 4,
  travel: 5,
  activities: 6,
  objects: 7,
  symbols: 8,
  flags: 9,
});

/**
 * The newest Emoji version kept by default. Emoji 15.0 draws on current Android,
 * iOS, macOS and Windows 11 and in Noto Color Emoji; later ones show as tofu on
 * older systems. Raise it when every system you ship has the newer font.
 */
export const DEFAULT_MAX_VERSION = 15;

/** The most recents the picker keeps by default. */
export const DEFAULT_RECENTS_LIMIT = 24;

const SKIN_TONES = 5;

const words = (text) =>
  String(text)
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);

const toEmoji = ([emoji, name, group, extra, , skins]) => ({
  emoji,
  name,
  group,
  // A leading space before every word, so " smi" finds a word that starts "smi".
  search: ` ${[...new Set([...words(name), ...words(extra)])].join(' ')}`,
  skins: skins ? skins.split(' ') : [],
});

const cache = new Map();

/**
 * The picker's data: every emoji up to `maxVersion`, in emojibase's order.
 * Answer the picker's resource with it: `emojiData: ([v]) => emojiData({ maxVersion: v })`.
 * @param {{ maxVersion?: number }} [options]
 */
export function emojiData(options = {}) {
  const maxVersion = Number.isFinite(options.maxVersion) ? options.maxVersion : DEFAULT_MAX_VERSION;
  if (!cache.has(maxVersion)) {
    const emojis = rows.filter((r) => r[4] <= maxVersion).map(toEmoji);
    cache.set(maxVersion, Object.freeze({ source, emojis }));
  }
  return cache.get(maxVersion);
}

/**
 * A query's words as the picker reads them: lower case, split on anything that
 * is not a letter or digit (so ":smile:" is "smile").
 * @param {string} query
 */
export function queryWords(query) {
  return words(query ?? '');
}

/**
 * The emoji whose name or keywords hold a word starting with each of the query's
 * words, those whose name starts with the query first, else in table order.
 * An empty query finds nothing.
 * @param {string} query
 * @param {{ maxVersion?: number, limit?: number }} [options]
 */
export function searchEmoji(query, options = {}) {
  const want = queryWords(query);
  if (want.length === 0) return [];
  const limit = Number.isFinite(options.limit) && options.limit > 0 ? options.limit : Infinity;
  const hits = emojiData(options).emojis.filter((e) => want.every((w) => e.search.includes(` ${w}`)));
  const phrase = want.join(' ');
  const first = hits.filter((e) => e.name.toLowerCase().startsWith(phrase));
  const rest = hits.filter((e) => !e.name.toLowerCase().startsWith(phrase));
  return [...first, ...rest].slice(0, limit);
}

/**
 * The emoji drawn in a skin tone: 0 is the default (yellow), 1..5 light to dark.
 * An emoji with no skins, or a tone out of range, is drawn as it is.
 * @param {{ emoji: string, skins: string[] }} emoji
 * @param {number} tone
 */
export function withTone(emoji, tone) {
  if (!Number.isInteger(tone) || tone < 1 || tone > SKIN_TONES) return emoji.emoji;
  return emoji.skins.length === SKIN_TONES ? emoji.skins[tone - 1] : emoji.emoji;
}

/**
 * Recents with `emoji` first, any earlier copy dropped, cut to `limit`. Returns a
 * new list; the one passed in is left as it was.
 * @param {string[]} recents
 * @param {string} emoji
 * @param {number} [limit]
 */
export function addRecent(recents, emoji, limit = DEFAULT_RECENTS_LIMIT) {
  const cap = Number.isInteger(limit) && limit > 0 ? limit : DEFAULT_RECENTS_LIMIT;
  return [emoji, ...(recents ?? []).filter((r) => r !== emoji)].slice(0, cap);
}
