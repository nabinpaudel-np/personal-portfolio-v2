/**
 * Loads the inspector into a tab (once) and runs one of its actions:
 * "toggle" turns hover counting on or off, "selection" counts the selected text.
 *
 * Needs no host permission: the toolbar button, the shortcut and the right-click menu all grant
 * activeTab for the current tab. Pages Chrome keeps extensions out of make this throw.
 */
export async function runInspector(tab, action, frameId = 0) {
  const target = frameId ? { tabId: tab.id, frameIds: [frameId] } : { tabId: tab.id };
  await chrome.scripting.executeScript({ target, files: ["stats.js", "inspector.js"] });
  await chrome.scripting.executeScript({
    target,
    func: (name) => globalThis.__npCounter[name](),
    args: [action],
  });
}
