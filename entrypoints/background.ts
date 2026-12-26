import { msgNewWord } from "@/core/message";

export default defineBackground(() => {
  browser.commands.onCommand.addListener((cmd, tab) => {
    if (cmd !== "new-word" || !tab?.id) {
      return;
    }
    try {
      browser.tabs.sendMessage(tab.id, msgNewWord);
    } catch (err) {
      console.error("failed to send message", err);
    }
  });
});
