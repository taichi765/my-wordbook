import "./style.css";
import { createApp } from "vue";
import App from "./App.vue";
import nuxtui from "@nuxt/ui/vue-plugin";
import { createRouter, createWebHashHistory } from "vue-router";
import Words from "./Words.vue";
import ComingSoon from "./ComingSoon.vue";
import Quiz from "./Quiz.vue";
import { newLocalWordsStore } from "@/core/word.ts";
import { wordsStoreKey } from "@/core/injection-keys.ts";

const router = createRouter({
  routes: [
    { path: "/words", component: Words },
    {
      path: "/coming-soon",
      component: ComingSoon,
    },
    {
      path: "/quiz",
      component: Quiz,
    },
  ],
  history: createWebHashHistory(),
});

createApp(App).use(nuxtui).use(router).provide(wordsStoreKey, newLocalWordsStore()).mount("#app");
