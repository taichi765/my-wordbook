/**
 * Types related to word items.
 */

/**
 * Result of {@link WordsStore.addWord}
 */
type AddWordResult = { _tag: "Ok" } | { _tag: "AlreadyExists" } | { _tag: "InvalidHeadWord" };

export interface WordsStore {
  addWord(headWord: string, description: string, sources: string): Promise<AddWordResult>;
  loadWords(): Promise<Array<WordEntity>>;
  /**
   * Returns whether or not the word existed and was removed.
   */
  removeWord(id: number): Promise<boolean>;
  /**
   * Returns whether or not the word existed and was updated.
   */
  updateWord(word: WordEntity): Promise<boolean>;
}

export interface WordEntity {
  id: number;
  headWord: string;
  description: string;
  source: string;
  date: Date;
}

export function newLocalWordsStore(): WordsStore {
  const wordsStorage = storage.defineItem<Array<WordEntity>>("local:words", {
    init: () => [],
  });
  const nextIdStorage = storage.defineItem<number>("local:nextId", {
    init: () => 0,
  });
  return {
    async addWord(headWord, description, sources) {
      if (!validateHeadWord(headWord)) {
        return {
          _tag: "InvalidHeadWord",
        };
      }

      const oldWords = await wordsStorage.getValue();
      if (
        oldWords.find((w) => {
          return w.headWord === headWord;
        })
      ) {
        return { _tag: "AlreadyExists" };
      }

      const nextId = await nextIdStorage.getValue();
      await nextIdStorage.setValue(nextId + 1);
      const newWords = oldWords.concat({
        headWord,
        description,
        source: sources,
        date: new Date(),
        id: nextId,
      });
      await wordsStorage.setValue(newWords);
      return { _tag: "Ok" };
    },
    async loadWords() {
      return await wordsStorage.getValue();
    },
    async removeWord(id) {
      const oldWords = await wordsStorage.getValue();
      const idx = oldWords.findIndex((w) => w.id === id);
      if (idx < 0) {
        return false;
      }
      const newWords = oldWords.toSpliced(idx, 1);
      await wordsStorage.setValue(newWords);
      return true;
    },
    async updateWord(word) {
      const oldWords = await wordsStorage.getValue();
      const idx = oldWords.findIndex((w) => w.id === word.id);
      if (idx < 0) {
        return false;
      }
      const newWords = structuredClone(oldWords);
      newWords[idx] = word;
      await wordsStorage.setValue(newWords);
      return true;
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
  if (!/^[a-zA-Z,. ]*$/.test(word)) {
    return false;
  }
  return true;
}
