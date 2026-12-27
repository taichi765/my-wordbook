import type { InjectionKey } from "vue";
import type { WordsStore } from "./word";

export const wordsStoreKey = Symbol() as InjectionKey<WordsStore>;
