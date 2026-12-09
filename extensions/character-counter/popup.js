import { runInspector } from "./start.js";

const { count, rows, summary } = globalThis.npTextStats;
const $ = (selector) => document.querySelector(selector);

$("#version").textContent = `v${chrome.runtime.getManifest().version}`;

async function activeTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

/* Hover counting */

$("#hover").addEventListener("click", async () => {
  const button = $("#hover");
  $("#error").hidden = true;
  button.disabled = true;
  try {
    await runInspector(await activeTab(), "toggle");
    window.close();
  } catch {
    $("#error").hidden = false;
    button.disabled = false;
  }
});

/* Selected text */

// Runs in the page: the selected text, or the selected part of a focused text field.
function readSelection() {
  const field = document.activeElement;
  const isField =
    field?.localName === "textarea" || (field?.localName === "input" && /^(text|search|url|email|tel)$/.test(field.type));
  if (isField && field.selectionEnd > field.selectionStart) {
    return field.value.slice(field.selectionStart, field.selectionEnd);
  }
  return getSelection()?.toString() ?? "";
}

async function selectedText() {
  const tab = await activeTab();
  let results;
  try {
    results = await chrome.scripting.executeScript({ target: { tabId: tab.id, allFrames: true }, func: readSelection });
  } catch {
    // Frames from other sites aren't covered by activeTab; the top page still is.
    results = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: readSelection });
  }
  return results.map((r) => r.result).find((text) => text?.trim()) ?? "";
}

function flash(button, text) {
  const label = (button.dataset.label ??= button.textContent);
  button.textContent = text;
  setTimeout(() => (button.textContent = label), 1200);
}

/** The async clipboard, with the older copy command as a fallback. */
async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

async function copyInto(button, text) {
  flash(button, (await writeClipboard(text)) ? "Copied" : "Couldn't copy");
}

selectedText()
  .catch(() => "")
  .then((text) => {
    if (!text.trim()) return;
    const result = count(text);
    $("#stats").replaceChildren(
      ...rows(result).map(([, label, value]) => {
        const group = document.createElement("div");
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = label;
        dd.textContent = value;
        group.append(dt, dd);
        return group;
      }),
    );
    $("#stats").hidden = false;
    $("#copy-row").hidden = false;
    $("#selection-empty").hidden = true;
    $("#copy-counts").addEventListener("click", (event) => copyInto(event.currentTarget, summary(result)));
    $("#copy-text").addEventListener("click", (event) => copyInto(event.currentTarget, text));
  });

/* Shortcut */

chrome.commands.getAll().then((commands) => {
  const command = commands.find((c) => c.name === "toggle-inspector");
  $("#shortcut").textContent = command?.shortcut || "Not set";
});

$("#change-shortcut").addEventListener("click", () => {
  chrome.tabs.create({ url: "chrome://extensions/shortcuts" });
});
