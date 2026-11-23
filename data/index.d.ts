/** One emoji, as the picker's `Emoji` shape carries it. */
export interface Emoji {
  /** The emoji in its default (yellow) form. */
  emoji: string;
  /** Its CLDR name ("grinning face"), read aloud and shown in the preview. */
  name: string;
  /** Its group, one of `EMOJI_GROUPS`' numbers. */
  group: number;
  /** Lower-case words of its name and keywords, each after a space. */
  search: string;
  /** Its five single-tone forms, light to dark, or `[]`. */
  skins: string[];
}

/** The picker's data, as the `EmojiData` shape carries it. */
export interface EmojiData {
  /** Where the table came from ("emojibase-data 18.0.0 (en)"). */
  source: string;
  emojis: Emoji[];
}

export declare const EMOJI_GROUPS: Readonly<{
  smileys: 0;
  people: 1;
  nature: 3;
  food: 4;
  travel: 5;
  activities: 6;
  objects: 7;
  symbols: 8;
  flags: 9;
}>;
export declare const DEFAULT_MAX_VERSION: number;
export declare const DEFAULT_RECENTS_LIMIT: number;

export declare function emojiData(options?: { maxVersion?: number }): EmojiData;
export declare function queryWords(query: string): string[];
export declare function searchEmoji(query: string, options?: { maxVersion?: number; limit?: number }): Emoji[];
export declare function withTone(emoji: Pick<Emoji, 'emoji' | 'skins'>, tone: number): string;
export declare function addRecent(recents: readonly string[], emoji: string, limit?: number): string[];
