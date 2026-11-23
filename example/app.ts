// The example's data module: the picker's emoji table, from exact-emoji/data.
// `maxVersion` keeps emoji every shipped system's font draws (Emoji 15.0).
import type { Answer, Result, Sources } from './app.contract.d.ts';
import { emojiData } from 'exact-emoji/data';

export const grants = '';

const sources: Sources = {
  emojiData: ([maxVersion]): Result<'emojiData'> => emojiData({ maxVersion }),
};
export const answer: Answer = (source, args, store, storage, native) =>
  sources[source](args, store, storage, native);
