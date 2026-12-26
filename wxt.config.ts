import { defineConfig } from "wxt";
import tailwindcss from "@tailwindcss/vite";
import nuxtui from "@nuxt/ui/vite";

// See https://wxt.dev/api/reference/wxt/interfaces/inlineconfig.html
export default defineConfig({
  modules: ["@wxt-dev/module-vue"],
  manifest: {
    permissions: ["storage"],
    commands: {
      "new-word": {
        suggested_key: "Ctrl+D",
        description: "Add new word to the wordbook",
      },
    },
  },
  vite: () => ({
    plugins: [tailwindcss(), nuxtui()],
  }),
});
