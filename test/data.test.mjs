// exact-emoji/data: the table's shape and the search, tone and recents rules.
// The picker's own behaviour (tabs, keyboard, persistence) is tested in
// example/app.test.contract.
import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import {
  DEFAULT_MAX_VERSION,
  DEFAULT_RECENTS_LIMIT,
  EMOJI_GROUPS,
  addRecent,
  emojiData,
  queryWords,
  searchEmoji,
  withTone,
} from '../data/index.js';
import { rows } from '../data/emojibase.js';

describe('emojiData', () => {
  test('answers exactly the EmojiData shape, with no extra fields', () => {
    const data = emojiData();
    expect(Object.keys(data).sort()).toEqual(['emojis', 'source']);
    expect(data.source).toMatch(/^emojibase-data \d+\.\d+\.\d+ \(en\)$/);
    for (const e of data.emojis) {
      expect(Object.keys(e).sort()).toEqual(['emoji', 'group', 'name', 'search', 'skins']);
      expect(typeof e.emoji).toBe('string');
      expect(e.name.length).toBeGreaterThan(0);
      expect(e.search.startsWith(' ')).toBe(true);
      expect([0, 5]).toContain(e.skins.length);
    }
  });

  test('keeps every group a tab shows and drops the skin and hair components', () => {
    const groups = new Set(emojiData().emojis.map((e) => e.group));
    expect([...groups].sort((a, b) => a - b)).toEqual(Object.values(EMOJI_GROUPS));
    expect(groups.has(2)).toBe(false);
  });

  test('cuts the table at maxVersion, Emoji 15.0 by default', () => {
    const all = emojiData({ maxVersion: 99 }).emojis.length;
    const byDefault = emojiData().emojis.length;
    const old = emojiData({ maxVersion: 12 }).emojis.length;
    expect(DEFAULT_MAX_VERSION).toBe(15);
    expect(all).toBe(rows.length);
    expect(byDefault).toBeLessThan(all);
    expect(old).toBeLessThan(byDefault);
    expect(emojiData().emojis.some((e) => e.name === 'shaking face')).toBe(true); // 15.0
    expect(emojiData().emojis.some((e) => e.name === 'face with bags under eyes')).toBe(false); // 16.0
  });

  test('opens in emojibase order, grinning face first', () => {
    expect(emojiData().emojis[0]).toMatchObject({ emoji: '😀', name: 'grinning face', group: 0 });
  });

  test('answers the same frozen object for the same version', () => {
    expect(emojiData({ maxVersion: 14 })).toBe(emojiData({ maxVersion: 14 }));
    expect(Object.isFrozen(emojiData())).toBe(true);
  });

  test('keeps the shipped table small', () => {
    const bytes = readFileSync(new URL('../data/emojibase.js', import.meta.url)).byteLength;
    expect(bytes).toBeLessThan(200_000);
  });
});

describe('queryWords', () => {
  test('lower-cases and splits on anything not a letter or digit', () => {
    expect(queryWords(':Thumbs_Up:')).toEqual(['thumbs', 'up']);
    expect(queryWords('  red   heart ')).toEqual(['red', 'heart']);
    expect(queryWords('')).toEqual([]);
    expect(queryWords('हिन्दी')).toEqual(['हिन्दी']); // combining marks stay in their word
  });
});

describe('searchEmoji', () => {
  test('finds by keyword, not only by name', () => {
    expect(searchEmoji('pizza').map((e) => e.emoji)).toEqual(['🍕']);
    expect(searchEmoji('lol').map((e) => e.emoji)).toContain('😂');
  });

  test('matches the start of a word, so "cat" is not "scatter"', () => {
    const names = searchEmoji('cat').map((e) => e.name);
    expect(names).toContain('cat face');
    expect(names.every((n) => !/\bs?catter/.test(n))).toBe(true);
  });

  test('needs every word, and puts a name that starts with the query first', () => {
    const hits = searchEmoji('heart red');
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.every((e) => e.search.includes(' heart') && e.search.includes(' red'))).toBe(true);
    expect(searchEmoji('thumbs up')[0].name).toBe('thumbs up');
  });

  test('finds a hyphenated or quoted name as it is written', () => {
    expect(searchEmoji('T-shirt')[0].name).toBe('t-shirt');
    expect(searchEmoji('upside-down')[0].name).toBe('upside-down face');
    expect(searchEmoji("man's shoe")[0].name).toBe('man’s shoe');
  });

  test('an empty query finds nothing, and limit cuts the list', () => {
    expect(searchEmoji('')).toEqual([]);
    expect(searchEmoji('face', { limit: 3 })).toHaveLength(3);
  });
});

describe('withTone', () => {
  const wave = emojiData().emojis.find((e) => e.name === 'waving hand');
  const grin = emojiData().emojis[0];

  test('draws tones 1..5 light to dark', () => {
    expect(wave.skins).toEqual(['👋🏻', '👋🏼', '👋🏽', '👋🏾', '👋🏿']);
    expect(withTone(wave, 3)).toBe('👋🏽');
  });

  test('keeps the default for tone 0, a tone out of range, or an emoji with no skins', () => {
    expect(withTone(wave, 0)).toBe('👋');
    expect(withTone(wave, 6)).toBe('👋');
    expect(withTone(wave, 2.5)).toBe('👋');
    expect(withTone(grin, 4)).toBe('😀');
  });
});

describe('addRecent', () => {
  test('puts the emoji first, drops its earlier copy, and leaves the input as it was', () => {
    const before = ['🍕', '😀', '🏁'];
    expect(addRecent(before, '😀')).toEqual(['😀', '🍕', '🏁']);
    expect(before).toEqual(['🍕', '😀', '🏁']);
  });

  test('keeps at most the limit, 24 by default', () => {
    const many = Array.from({ length: 30 }, (_, i) => String(i));
    expect(addRecent(many, 'x')).toHaveLength(DEFAULT_RECENTS_LIMIT);
    expect(addRecent(many, 'x', 2)).toEqual(['x', '0']);
    expect(addRecent(undefined, 'x')).toEqual(['x']);
  });
});
