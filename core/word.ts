/**
 * Types related to word items.
 */

export interface WordsStore {
  addWord(word: WordEntity): Promise<void>;
  loadWords(): Promise<Array<WordEntity>>;
}

export interface WordEntity {
  headWord: string;
  description: string;
  originUrl: Array<string>;
}

export function newLocalWordsStore(): WordsStore {
  const wordsStorage = storage.defineItem<Array<WordEntity>>("local:words", {
    fallback: [],
  });
  return {
    async addWord(word) {
      const oldWords = await wordsStorage.getValue();
      const newWords = oldWords.concat(word);
      await wordsStorage.setValue(newWords);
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
