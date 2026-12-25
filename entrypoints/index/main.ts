import "./style.css";
import { createApp } from "vue";
import App from "./App.vue";
import nuxtui from "@nuxt/ui/vue-plugin";
import { createRouter, createWebHashHistory } from "vue-router";
import Words from "./Words.vue";
import ComingSoon from "./ComingSoon.vue";
import Quiz from "./Quiz.vue";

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

createApp(App).use(nuxtui).use(router).mount("#app");

/*document.addEventListener("DOMContentLoaded", () => {
  useRouter().push("/words");
});*/
