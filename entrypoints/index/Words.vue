<script lang="ts" setup>
import NewWordModal from "@/components/NewWordModal.vue";
import { msgReloadWords } from "@/core/message";
import { newLocalWordsStore, type WordEntity } from "@/core/word";
import { ref } from "vue";

const wordsStore = newLocalWordsStore();

const allWords = ref<Array<WordEntity>>([]);
const filteredWords = computed<Array<WordEntity>>(() => {
  const searchWord = searchInput.value?.inputRef?.value;
  console.log(searchInput.value);
  if (searchWord === undefined || searchWord.trim().length === 0) {
    console.log("return early", searchWord);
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

const searchInput = useTemplateRef("search-input");
const includeDescriptionInSeaech = ref<boolean>(true);

const reloadWords = () => {
  wordsStore.loadWords().then((loadedWords) => {
    allWords.value = loadedWords;
  });
};

const addNewWord = (headWord: string, description: string, source: string) => {
  wordsStore
    .addWord({
      headWord,
      description,
      source,
      date: new Date(),
    })
    .then((res) => {
      if (res._tag != "Ok") {
        console.log("something went wrong while adding word: reason: ", res._tag);
        return;
      }
      reloadWords();
    });
};

defineShortcuts({
  ctrl_k: () => {
    searchInput.value?.inputRef?.focus();
  },
});

browser.runtime.onMessage.addListener((msg) => {
  if (msg !== msgReloadWords) {
    return;
  }
  reloadWords();
});

onMounted(() => {
  const defaultWords = [
    ["hoge", "ほげ"],
    ["fuga", "ふが"],
    ["apple", "りんご"],
    ["banana", "バナナ"],
    ["strawberry", "いちご"],
    ["revenue", "歳入"],
    ["Christmas", "クリスマス"],
    ["developer", "開発者"],
  ];
  defaultWords.forEach(([headWord, description]) => {
    wordsStore.addWord({
      headWord: headWord!,
      description: description!,
      source: "",
      date: new Date(),
    });
  });
  reloadWords();
});
</script>
<template>
  <UContainer class="flex justify-between">
    <UContainer class="flex items-center gap-2">
      <UInput ref="search-input" name="searchInput" placeholder="単語を検索" icon="i-lucide-search">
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
      <li v-for="w in filteredWords" class="list-style-none">
        <UCard :title="w.headWord" :description="w.description" :ui="{ root: 'w-3xs' }"> </UCard>
      </li>
    </ul>
  </UContainer>
</template>
