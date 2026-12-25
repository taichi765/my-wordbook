<script lang="ts" setup>
const openWordsPageInNewTab = () => {
  const url = browser.runtime.getURL("/index.html#/words");
  window.open(url);
};
</script>

<template>
  <button @click="openWordsPageInNewTab">単語リストを開く</button>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #54bc4ae0);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
