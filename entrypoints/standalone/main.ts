import "./style.css";
import { createApp } from "vue";
import App from "./App.vue";
import nuxtui from "@nuxt/ui/vue-plugin";
import { createRouter, createWebHistory, useRouter } from "vue-router";
import Words from "./Words.vue";
import ComingSoon from "./ComingSoon.vue";

const router = createRouter({
  routes: [
    { path: "/words", component: Words },
    {
      path: "/coming-soon",
      component: ComingSoon,
    },
  ],
  history: createWebHistory(),
});

createApp(App).use(nuxtui).use(router).mount("#app");

/*document.addEventListener("DOMContentLoaded", () => {
  useRouter().push("/words");
});*/
