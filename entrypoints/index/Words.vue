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

const dummyState: WordEntity = {
  id: -1,
  headWord: "",
  description: "",
  source: "",
  date: new Date(),
};
const editingState = reactive<WordEntity>(structuredClone(dummyState));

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

function reloadWords() {
  wordsStore.loadWords().then((loadedWords) => {
    allWords.value = loadedWords;
  });
}

function addNewWord(
  headWord: string,
  description: string,
  source: string,
  afterSuccess: () => void,
) {
  wordsStore.addWord(headWord, description, source).then((res) => {
    if (res._tag != "Ok") {
      console.error("something went wrong while adding word: reason: ", res._tag);
      return;
    }
    afterSuccess();
    reloadWords();
  });
}

function removeWord(id: number) {
  wordsStore.removeWord(id).then(() => {
    reloadWords();
  });
}

function editWord(w: WordEntity) {
  Object.assign(editingState, w);
}

function submitEdit() {
  if (editingState.id < 0) {
    console.warn("submitEdit() is called but editing word's id was dummy one");
    return;
  }
  wordsStore.updateWord(editingState).then(() => {
    Object.assign(editingState, dummyState);
    reloadWords();
  });
}

function cancelEdit() {
  Object.assign(editingState, dummyState);
}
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
    <ul class="flex flex-wrap gap-2" id="word-container">
      <li v-for="w in filteredWords">
        <UCard
          v-if="editingState.id != w.id"
          :ui="{
            root: 'w-3xs h-full flex flex-col',
            header: 'flex-none',
            body: 'flex-1',
            footer: 'flex-none',
          }"
        >
          <template #title>
            <div class="flex items-center justify-between">
              <div class="text-highlighted text-lg font-semibold">{{ w.headWord }}</div>
              <div class="flex gap-2">
                <UTooltip text="削除する">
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
                </UTooltip>
                <UTooltip text="編集する">
                  <UButton
                    icon="i-lucide-pen"
                    size="sm"
                    variant="outline"
                    @click="
                      () => {
                        editWord(w);
                      }
                    "
                  />
                </UTooltip>
              </div>
            </div>
          </template>
          <span v-text="w.description" class="whitespace-pre-line" />
          <template #footer>
            {{ w.source }}
          </template>
        </UCard>
        <UCard v-else :ui="{ root: 'w-3xs' }">
          <template #title>
            <div class="flex items-center justify-between">
              <UInput v-model="editingState.headWord" />
              <div class="flex gap-2">
                <UTooltip text="変更をキャンセル">
                  <UButton
                    icon="i-lucide-circle-x"
                    size="sm"
                    variant="outline"
                    color="error"
                    @click="cancelEdit"
                  />
                </UTooltip>
                <UTooltip text="変更を確定">
                  <UButton icon="i-lucide-check" size="sm" variant="outline" @click="submitEdit" />
                </UTooltip>
              </div>
            </div>
          </template>
          <UTextarea v-model="editingState.description" />
          <template #footer>
            <UTextarea v-model="editingState.source" />
          </template>
        </UCard>
      </li>
    </ul>
  </UContainer>
</template>
