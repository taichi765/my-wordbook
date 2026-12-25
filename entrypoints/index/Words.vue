<script lang="ts" setup>
import { newLocalWordsStore, type WordEntity } from "@/core/word";
import { ref } from "vue";

const wordsStore = newLocalWordsStore();

const headWordText = ref<string>("");
const descriptionText = ref<string>("");
const originUrlText = ref<string>("");

const words = ref<Array<WordEntity>>([]);

const reloadWords = () => {
  wordsStore.loadWords().then((loadedWords) => {
    words.value = loadedWords;
  });
};

const addNewWord = () => {
  const headWord = headWordText.value;
  const description = descriptionText.value;
  const originUrls = originUrlText.value.split("\n");

  wordsStore
    .addWord({
      headWord: headWord,
      description: description,
      source: originUrls,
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
      source: [],
      date: new Date(),
    });
  });
  reloadWords();
});
</script>
<template>
  <div>
    <input v-model="headWordText" type="text" placeholder="見出し語" name="headWord" required />
    <input
      v-model="descriptionText"
      type="text"
      placeholder="意味・補足"
      name="description"
      required
    />
    <input
      v-model="originUrlText"
      type="url"
      placeholder="単語を見つけたページ"
      name="originUrls"
    />
    <button @click="addNewWord">追加</button>
  </div>
  <div></div>
  <ul class="flex flex-wrap">
    <li v-for="w in words" class="list-style-none">
      <UCard :title="w.headWord" :description="w.description" :ui="{ root: 'w-3xs' }"> </UCard>
    </li>
  </ul>
</template>
