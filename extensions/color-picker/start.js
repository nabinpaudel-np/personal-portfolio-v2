/**
 * Starts picking on a tab: takes a screenshot of what's visible, loads the picker into the page and
 * hands it the screenshot. Used by the popup button and the keyboard shortcut.
 *
 * Needs no host permission: clicking the toolbar button or pressing the shortcut grants activeTab
 * for the current tab, which covers both captureVisibleTab and executeScript. Pages Chrome keeps
 * extensions out of (chrome://, the Web Store) make this throw.
 */
export async function startPicking(tab) {
  const image = await chrome.tabs.captureVisibleTab(tab.windowId, { format: "png" });
  await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["picker.js"] });
  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (dataUrl) => globalThis.__npColorPicker.start(dataUrl),
    args: [image],
  });
}
