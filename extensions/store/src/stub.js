// A stand-in for the chrome.* APIs, so the real popup renders with sample colors for the store screenshot.
// make-images.py injects this into popup.html; it never ships in the extension.
(() => {
  const last = `#${new URLSearchParams(location.search).get("last") || "FFB547"}`;
  const palette = ["#FF6B5B", "#2BA59A", "#3D4AA8", "#8E3B79", "#F8DCEC", "#78C2C4", "#2A1D3A", "#FFF6EA", "#1F7F86", "#E0607E", "#FFD37A"];
  const data = { last, history: [last, ...palette.filter((hex) => hex !== last)].slice(0, 12) };
  window.chrome = {
    runtime: { getManifest: () => ({ version: "1.0.0" }) },
    storage: { local: { get: async () => data, set: async () => {} }, onChanged: { addListener() {} } },
    tabs: { query: async () => [{}], create() {} },
    commands: { getAll: async () => [{ name: "pick-color", shortcut: "Alt+Shift+C" }] },
  };
  // Show the "Copied" state on the HEX row, as right after a click (no fade, so the capture isn't mid-way).
  addEventListener("DOMContentLoaded", () => {
    const style = document.createElement("style");
    style.textContent = "* { transition: none !important; }";
    document.head.append(style);
  });
  addEventListener("load", () =>
    setTimeout(() => {
      const row = document.querySelector('.format[data-format="hex"]');
      row.classList.add("copied");
      row.querySelector(".format-status").textContent = "Copied";
    }, 100),
  );
})();
