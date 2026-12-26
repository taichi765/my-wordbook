import { msgNewWord, msgReloadWords } from "@/core/message";
import { newLocalWordsStore } from "@/core/word";

export default defineContentScript({
  matches: ["<all_urls>"],
  main() {
    browser.runtime.onMessage.addListener((msg) => {
      if (msg !== msgNewWord) {
        return;
      }
      const selection = document.getSelection();
      if (!selection) {
        console.log("early return");
        return;
      }
      const headWord = selection.toString();
      newLocalWordsStore()
        .addWord({
          headWord,
          description: "",
          source: document.URL,
          date: new Date(),
        })
        .then((res) => {
          if (res._tag !== "Ok") {
            console.error("failed to add word", res);
            return;
          }
          browser.runtime.sendMessage(msgReloadWords);
        });
    });
  },
});
