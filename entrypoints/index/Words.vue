<script lang="ts" setup>
import NewWordModal from "@/components/NewWordModal.vue";
import { wordsStoreKey } from "@/core/injection-keys";
import { msgReloadWords } from "@/core/message";
import { type WordEntity, type WordsStore } from "@/core/word";
import { ref } from "vue";

const wordsStore = inject(wordsStoreKey) as WordsStore;

const allWords = ref<Array<WordEntity>>([]);
const filteredWords = computed<Array<WordEntity>>(() => {
  const searchWord = searchInputText.value;
  if (!searchWord || searchWord.trim().length === 0) {
    return allWords.value;
  }

  return allWords.value.filter((w) => {
    if (includeDescriptionInSeaech.value) {
      return w.headWord.includes(searchWord) || w.description.includes(searchWord);
    } else {
      return w.headWord.includes(searchWord);
    }
  });
});

const searchInputElem = useTemplateRef("search-input");
const searchInputText = ref<string>("");
const includeDescriptionInSeaech = ref<boolean>(true);

const reloadWords = () => {
  wordsStore.loadWords().then((loadedWords) => {
    allWords.value = loadedWords;
  });
};

const addNewWord = (
  headWord: string,
  description: string,
  source: string,
  afterSuccess: () => void,
) => {
  wordsStore.addWord(headWord, description, source).then((res) => {
    if (res._tag != "Ok") {
      console.error("something went wrong while adding word: reason: ", res._tag);
      return;
    }
    afterSuccess();
    reloadWords();
  });
};

const removeWord = (id: number) => {
  wordsStore.removeWord(id).then(() => {
    reloadWords();
  });
};

defineShortcuts({
  ctrl_k: () => {
    searchInputElem.value?.inputRef?.focus();
  },
});

browser.runtime.onMessage.addListener((msg) => {
  if (msg !== msgReloadWords) {
    return;
  }
  reloadWords();
});

onMounted(() => {
  reloadWords();
});
</script>
<template>
  <UContainer class="flex justify-between">
    <UContainer class="flex items-center gap-2">
      <UInput
        ref="search-input"
        v-model="searchInputText"
        name="searchInput"
        placeholder="単語を検索"
        icon="i-lucide-search"
      >
        <template #trailing>
          <UKbd value="ctrl_k" />
        </template>
      </UInput>
      <USwitch v-model="includeDescriptionInSeaech" label="意味・補足も検索対象にする" />
    </UContainer>
    <NewWordModal @submit="addNewWord" />
  </UContainer>
  <UContainer class="py-4">
    <ul class="flex flex-wrap gap-2">
      <li v-for="w in filteredWords" class="">
        <UCard :description="w.description" :ui="{ root: 'w-3xs' }">
          <template #title>
            <div class="flex items-center justify-between">
              <div class="text-highlighted text-lg font-semibold">{{ w.headWord }}</div>
              <div class="flex gap-2">
                <UButton icon="i-lucide-pen" size="sm" variant="outline" />
                <UButton
                  icon="i-lucide-trash"
                  size="sm"
                  variant="outline"
                  color="error"
                  @click="
                    () => {
                      removeWord(w.id);
                    }
                  "
                />
              </div>
            </div>
          </template>
          {{ w.source }}
        </UCard>
      </li>
    </ul>
  </UContainer>
</template>
