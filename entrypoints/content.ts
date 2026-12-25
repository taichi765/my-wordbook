export default defineContentScript({
  matches: ["https://example.com/*"],
  main() {
    console.log("Hello content.");
    document.addEventListener("selectionchange", (ev) => {
      console.log("selected!");
    });
  },
});
