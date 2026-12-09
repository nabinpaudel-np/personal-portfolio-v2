import { runInspector } from "./start.js";

const MENU_ID = "np-count-selection";

chrome.runtime.onInstalled.addListener(async () => {
  await chrome.contextMenus.removeAll(); // an update re-runs this; avoid a duplicate-id error
  chrome.contextMenus.create({
    id: MENU_ID,
    title: "Count characters and words",
    contexts: ["selection", "editable"],
  });
});

const warn = (error) => console.warn("Character Counter: couldn't run on this page.", error);

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== MENU_ID || !tab) return;
  runInspector(tab, "selection", info.frameId).catch(warn);
});

chrome.commands.onCommand.addListener((command, tab) => {
  if (command !== "toggle-inspector" || !tab) return;
  runInspector(tab, "toggle").catch(warn);
});
