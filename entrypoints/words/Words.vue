<script lang="ts" setup>
import { newLocalWordsStore, validateHeadWord, type WordEntity } from "@/core/word";
import { ref } from "vue";

const headWordText = ref<string>("");
const descriptionText = ref<string>("");
const originUrlText = ref<string>("");

const words = ref<Array<WordEntity>>([]);

const reloadWords = () => {
  newLocalWordsStore()
    .loadWords()
    .then((loadedWords) => {
      words.value = loadedWords;
    });
};

const addNewWord = () => {
  const headWord = headWordText.value;
  const description = descriptionText.value;
  if (!validateHeadWord(headWord)) {
    return;
  }
  if (description.trim().length === 0) {
    return;
  }
  const originUrls = originUrlText.value.split("\n");

  newLocalWordsStore()
    .addWord({
      headWord: headWord,
      description: description,
      originUrl: originUrls,
    })
    .then(() => {
      reloadWords();
    });
};

onMounted(()=>{
    reloadWords()
})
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
  <ul>
    <li v-for="w in words">{{ w.headWord }} | {{ w.description }}</li>
  </ul>
</template>
