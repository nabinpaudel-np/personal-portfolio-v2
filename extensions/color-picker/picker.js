/**
 * The on-page picker. start.js injects this file, then calls __npColorPicker.start(screenshot).
 *
 * Colors are read from a screenshot of the visible tab, not from the DOM, so it works on images,
 * gradients, video frames and canvas, and overlapping elements can't fool it. Everything it draws
 * lives in a closed shadow root, so page styles can't reach it and it can't leak into the page.
 */
(() => {
  if (globalThis.__npColorPicker) return;

  const CELLS = 11; // pixels across the loupe; odd, so there is a center pixel
  const CELL = 12; // on-screen size of one magnified pixel, in CSS px
  const LOUPE = CELLS * CELL;
  const HALF = (CELLS - 1) / 2;
  const HISTORY_MAX = 24;

  const STYLES = `
    :host { all: initial; }
    * { box-sizing: border-box; }
    .layer {
      position: fixed; inset: 0; cursor: none; outline: none;
      pointer-events: auto; background: transparent;
    }
    .hint, .readout, .toast {
      position: fixed; display: flex; align-items: center; gap: 8px;
      border: 1px solid #334155; border-radius: 999px; background: #0b0f17; color: #f1f5f9;
      box-shadow: 0 8px 24px rgb(0 0 0 / .35);
      font: 500 12px/1 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
      pointer-events: none; white-space: nowrap;
    }
    .hint { top: 16px; left: 50%; transform: translateX(-50%); padding: 8px 14px; color: #cbd5e1; }
    .hint b { color: #f1f5f9; font-weight: 600; }
    .hint i { width: 1px; height: 12px; background: #334155; }
    .loupe {
      position: fixed; width: ${LOUPE}px; height: ${LOUPE}px; border-radius: 50%; overflow: hidden;
      border: 2px solid #f1f5f9; background: #0b0f17;
      box-shadow: 0 0 0 1px rgb(0 0 0 / .4), 0 12px 32px rgb(0 0 0 / .45);
      pointer-events: none; transform: translate(-50%, -50%);
    }
    .loupe canvas { display: block; width: 100%; height: 100%; }
    .readout { padding: 6px 10px 6px 6px; transform: translateX(-50%); }
    .chip { width: 16px; height: 16px; border-radius: 999px; box-shadow: inset 0 0 0 1px rgb(255 255 255 / .2); }
    .code { font: 500 12px/1 ui-monospace, "SF Mono", Menlo, Consolas, monospace; letter-spacing: .02em; }
    .toast {
      left: 50%; bottom: 24px; padding: 8px 14px 8px 8px; transform: translate(-50%, 8px); opacity: 0;
      transition: opacity .15s ease-out, transform .15s ease-out;
    }
    .toast.show { opacity: 1; transform: translate(-50%, 0); }
    .toast .chip { width: 20px; height: 20px; }
    .toast small { color: #94a3b8; font-size: 12px; }
    [hidden] { display: none !important; }
    @media (prefers-reduced-motion: reduce) { .toast { transition: none; } }
  `;

  /** Tiny element builder: h("div", { class: "x" }, child, "text"). */
  function h(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attrs)) {
      if (name === "class") node.className = value;
      else node.setAttribute(name, value);
    }
    node.append(...children);
    return node;
  }

  /** The screenshot comes as a data URL; decode it without a network request, so page CSP can't block it. */
  function decode(dataUrl) {
    const binary = atob(dataUrl.slice(dataUrl.indexOf(",") + 1));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return createImageBitmap(new Blob([bytes], { type: "image/png" }));
  }

  const toHex = (r, g, b) => "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Some pages block the async clipboard (permissions policy); the old way still works there.
      const area = h("textarea", { readonly: "", style: "position:fixed;top:0;left:0;opacity:0;pointer-events:none;" });
      area.value = text;
      document.documentElement.append(area);
      area.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {}
      area.remove();
      return ok;
    }
  }

  async function remember(hex) {
    try {
      const { history = [] } = await chrome.storage.local.get("history");
      const next = [hex, ...history.filter((item) => item !== hex)].slice(0, HISTORY_MAX);
      await chrome.storage.local.set({ history: next, last: hex });
    } catch {}
  }

  let active = false;

  async function start(dataUrl) {
    if (active) return;
    active = true;
    let bitmap;
    try {
      bitmap = await decode(dataUrl);
    } catch (error) {
      active = false;
      throw error;
    }

    const source = document.createElement("canvas");
    source.width = bitmap.width;
    source.height = bitmap.height;
    const pixels = source.getContext("2d", { willReadFrequently: true });
    pixels.drawImage(bitmap, 0, 0);
    bitmap.close();

    // Screenshot pixels per CSS pixel (device pixel ratio times page zoom).
    const scaleX = source.width / innerWidth;
    const scaleY = source.height / innerHeight;

    const host = document.createElement("np-color-picker");
    for (const [prop, value] of [
      ["position", "fixed"],
      ["inset", "0"],
      ["z-index", "2147483647"],
      ["display", "block"],
      ["pointer-events", "none"],
    ]) {
      host.style.setProperty(prop, value, "important");
    }
    const root = host.attachShadow({ mode: "closed" });
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(STYLES);
    root.adoptedStyleSheets = [sheet];

    const layer = h("div", {
      class: "layer",
      tabindex: "-1",
      role: "application",
      "aria-label": "Color picker. Move to choose a color, click to copy it, Escape to cancel.",
    });
    const hint = h(
      "div",
      { class: "hint" },
      h("span", {}, h("b", {}, "Click"), " to copy"),
      h("i"),
      h("span", {}, h("b", {}, "Arrow keys"), " to nudge"),
      h("i"),
      h("span", {}, h("b", {}, "Esc"), " to cancel"),
    );
    const canvas = h("canvas");
    const loupe = h("div", { class: "loupe", hidden: "" }, canvas);
    const readoutChip = h("span", { class: "chip" });
    const readoutCode = h("span", { class: "code" });
    const readout = h("div", { class: "readout", hidden: "" }, readoutChip, readoutCode);
    root.append(layer, hint, loupe, readout);

    const dpr = devicePixelRatio || 1;
    canvas.width = Math.round(LOUPE * dpr);
    canvas.height = Math.round(LOUPE * dpr);
    const lens = canvas.getContext("2d");
    lens.scale(dpr, dpr);

    // Position in screenshot pixels, so arrow keys can nudge by a single device pixel.
    let x = null;
    let y = null;
    let hex = null;
    let frame = 0;

    function render() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (x === null) return;
      const block = pixels.getImageData(x - HALF, y - HALF, CELLS, CELLS).data;
      lens.fillStyle = "#0b0f17";
      lens.fillRect(0, 0, LOUPE, LOUPE);
      for (let row = 0; row < CELLS; row++) {
        for (let col = 0; col < CELLS; col++) {
          const i = (row * CELLS + col) * 4;
          if (block[i + 3] === 0) continue; // off the edge of the screenshot
          lens.fillStyle = `rgb(${block[i]} ${block[i + 1]} ${block[i + 2]})`;
          lens.fillRect(col * CELL, row * CELL, CELL, CELL);
        }
      }
      lens.strokeStyle = "rgb(128 128 128 / .22)";
      lens.lineWidth = 1;
      lens.beginPath();
      for (let k = 1; k < CELLS; k++) {
        lens.moveTo(k * CELL + 0.5, 0);
        lens.lineTo(k * CELL + 0.5, LOUPE);
        lens.moveTo(0, k * CELL + 0.5);
        lens.lineTo(LOUPE, k * CELL + 0.5);
      }
      lens.stroke();
      // Center pixel: a dark then a light outline, so it shows on any color.
      const c = HALF * CELL;
      lens.lineWidth = 2;
      lens.strokeStyle = "rgb(0 0 0 / .7)";
      lens.strokeRect(c - 1, c - 1, CELL + 2, CELL + 2);
      lens.lineWidth = 1;
      lens.strokeStyle = "#ffffff";
      lens.strokeRect(c + 0.5, c + 0.5, CELL - 1, CELL - 1);

      const center = (HALF * CELLS + HALF) * 4;
      hex = toHex(block[center], block[center + 1], block[center + 2]);

      const left = x / scaleX;
      const top = y / scaleY;
      loupe.style.left = `${left}px`;
      loupe.style.top = `${top}px`;
      loupe.hidden = false;

      readoutChip.style.background = hex;
      readoutCode.textContent = hex;
      readout.hidden = false;
      const below = top + LOUPE / 2 + 10;
      readout.style.top = `${below + 32 > innerHeight ? top - LOUPE / 2 - 40 : below}px`;
      readout.style.left = `${Math.min(Math.max(left, 56), innerWidth - 56)}px`;
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    function moveTo(nextX, nextY) {
      x = Math.min(Math.max(Math.round(nextX), 0), source.width - 1);
      y = Math.min(Math.max(Math.round(nextY), 0), source.height - 1);
      schedule();
    }

    function stop() {
      if (frame) cancelAnimationFrame(frame);
      removeEventListener("keydown", onKey, true);
      removeEventListener("resize", cancel);
      document.removeEventListener("visibilitychange", onHidden);
      source.width = source.height = 0;
      active = false;
    }

    function cancel() {
      stop();
      host.remove();
    }

    async function pick() {
      if (!hex) return;
      const picked = hex;
      stop();
      for (const node of [layer, hint, loupe, readout]) node.remove();
      const copied = await copy(picked);
      remember(picked);

      const chip = h("span", { class: "chip" });
      chip.style.background = picked;
      const toast = h(
        "div",
        { class: "toast", role: "status" },
        chip,
        h("span", { class: "code" }, picked),
        h("small", {}, copied ? "copied" : "saved, open the extension to copy"),
      );
      root.append(toast);
      requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add("show")));
      setTimeout(() => host.remove(), 1600);
    }

    function onKey(event) {
      const step = event.shiftKey ? 10 : 1;
      const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
      if (event.key === "Escape") cancel();
      else if (event.key === "Enter" || event.key === " ") pick();
      else if (moves[event.key]) {
        if (x === null) moveTo(source.width / 2, source.height / 2);
        else moveTo(x + moves[event.key][0], y + moves[event.key][1]);
      } else return;
      event.preventDefault();
      event.stopPropagation();
    }

    // The screenshot is a still: once the page resizes or the tab is left, it no longer matches.
    const onHidden = () => document.hidden && cancel();

    layer.addEventListener("pointermove", (event) => moveTo(event.clientX * scaleX, event.clientY * scaleY));
    layer.addEventListener("pointerleave", () => {
      loupe.hidden = readout.hidden = true;
    });
    for (const type of ["pointerdown", "mousedown", "mouseup", "contextmenu"]) {
      layer.addEventListener(type, (event) => {
        event.preventDefault();
        event.stopPropagation();
      });
    }
    layer.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      moveTo(event.clientX * scaleX, event.clientY * scaleY);
      render();
      pick();
    });
    // Scrolling would move the page under a still screenshot, so the wheel does nothing while picking.
    layer.addEventListener("wheel", (event) => event.preventDefault(), { passive: false });
    addEventListener("keydown", onKey, true);
    addEventListener("resize", cancel);
    document.addEventListener("visibilitychange", onHidden);

    document.documentElement.append(host);
    layer.focus({ preventScroll: true });
  }

  globalThis.__npColorPicker = { start };
})();
