import { startPicking } from "./start.js";

const $ = (selector) => document.querySelector(selector);

const pickButton = $("#pick");
const errorBox = $("#error");
const current = $("#current");
const currentEmpty = $("#current-empty");
const swatch = $("#swatch");
const history = $("#history");
const historyEmpty = $("#history-empty");
const clearButton = $("#clear");

$("#version").textContent = `v${chrome.runtime.getManifest().version}`;

/* Color formats */

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
}

function rgbToHsl([r, g, b]) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }
  return [h, Math.round(s * 100), Math.round(l * 100)];
}

function formats(hex) {
  const rgb = hexToRgb(hex);
  const [h, s, l] = rgbToHsl(rgb);
  return { hex, rgb: `rgb(${rgb.join(", ")})`, hsl: `hsl(${h}, ${s}%, ${l}%)` };
}

/* Copying */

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

const timers = new WeakMap();

async function copyFrom(button, value = button.querySelector(".format-value").textContent) {
  const status = button.querySelector(".format-status");
  status.textContent = (await writeClipboard(value)) ? "Copied" : "Couldn't copy";
  button.classList.add("copied");
  clearTimeout(timers.get(button));
  timers.set(
    button,
    setTimeout(() => {
      button.classList.remove("copied");
      status.textContent = "Copy";
    }, 1200),
  );
}

for (const button of document.querySelectorAll(".format")) {
  button.addEventListener("click", () => copyFrom(button));
}

/* Rendering */

function render({ last = null, history: picks = [] }) {
  current.hidden = !last;
  currentEmpty.hidden = Boolean(last);
  if (last) {
    const values = formats(last);
    swatch.style.background = last;
    for (const button of document.querySelectorAll(".format")) {
      button.querySelector(".format-value").textContent = values[button.dataset.format];
      button.setAttribute("aria-label", `Copy ${values[button.dataset.format]}`);
    }
  }

  history.replaceChildren(
    ...picks.map((hex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.style.background = hex;
      button.title = hex;
      button.setAttribute("aria-label", `${hex}, show and copy`);
      button.setAttribute("aria-current", String(hex === last));
      button.addEventListener("click", async () => {
        copyFrom(document.querySelector('.format[data-format="hex"]'), hex);
        await chrome.storage.local.set({ last: hex });
      });
      const item = document.createElement("li");
      item.append(button);
      return item;
    }),
  );
  historyEmpty.hidden = picks.length > 0;
  clearButton.hidden = picks.length === 0;
}

async function load() {
  render(await chrome.storage.local.get(["last", "history"]));
}

chrome.storage.onChanged.addListener((_changes, area) => {
  if (area === "local") load();
});

clearButton.addEventListener("click", () => chrome.storage.local.set({ history: [] }));

/* Picking */

pickButton.addEventListener("click", async () => {
  errorBox.hidden = true;
  pickButton.disabled = true;
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    await startPicking(tab);
    window.close();
  } catch {
    errorBox.hidden = false;
    pickButton.disabled = false;
  }
});

/* Shortcut */

chrome.commands.getAll().then((commands) => {
  const command = commands.find((c) => c.name === "pick-color");
  $("#shortcut").textContent = command?.shortcut || "Not set";
});

$("#change-shortcut").addEventListener("click", () => {
  chrome.tabs.create({ url: "chrome://extensions/shortcuts" });
});

load();
