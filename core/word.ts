/**
 * Types related to word items.
 */

/**
 * Result of {@link WordsStore.addWord}
 */
type AddWordResult = { _tag: "Ok" } | { _tag: "AlreadyExists" } | { _tag: "InvalidHeadWord" };

export interface WordsStore {
  addWord(word: WordEntity): Promise<AddWordResult>;
  loadWords(): Promise<Array<WordEntity>>;
}

export interface WordEntity {
  headWord: string;
  description: string;
  source: string;
  date: Date;
}

export function newLocalWordsStore(): WordsStore {
  const wordsStorage = storage.defineItem<Array<WordEntity>>("local:words", {
    fallback: [],
  });
  return {
    async addWord(word) {
      if (!validateHeadWord(word.headWord)) {
        return {
          _tag: "InvalidHeadWord",
        };
      }

      const oldWords = await wordsStorage.getValue();
      if (oldWords.includes(word)) {
        return {
          _tag: "AlreadyExists",
        };
      }

      const newWords = oldWords.concat(word);
      await wordsStorage.setValue(newWords);
      return { _tag: "Ok" };
    },
    async loadWords() {
      return await wordsStorage.getValue();
    },
  };
}

/**
 * Returns whether the given word is valid or not.
 */
export function validateHeadWord(word: string): boolean {
  if (word.trim().length === 0) {
    return false;
  }
  if (!/^[a-zA-Z,.]*$/.test(word)) {
    return false;
  }
  return true;
}
