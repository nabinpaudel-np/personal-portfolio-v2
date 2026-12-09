import { startPicking } from "./start.js";

chrome.commands.onCommand.addListener((command, tab) => {
  if (command !== "pick-color" || !tab) return;
  startPicking(tab).catch((error) => {
    // Most likely a page Chrome doesn't let extensions read (chrome://, the Web Store).
    console.warn("Handoff Color Picker: couldn't start on this page.", error);
  });
});
