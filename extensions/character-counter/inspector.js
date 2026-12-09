/**
 * The on-page inspector. start.js injects stats.js and this file, then calls
 * __npCounter.toggle() (hover counting on/off) or __npCounter.selection() (count the selected text).
 *
 * Hover mode: an outline follows the element under the cursor and a card shows its counts. Clicking
 * pins the card (page clicks are held back while the inspector is on, so links don't fire), with
 * buttons to copy the counts or the text. Arrow up/down walk to the parent/child element.
 * Everything it draws lives in a closed shadow root, so page styles can't reach it.
 */
(() => {
  if (globalThis.__npCounter) return;
  const { count, rows, summary } = globalThis.npTextStats;

  const STYLES = `
    :host { all: initial; }
    * { box-sizing: border-box; margin: 0; }
    .box {
      position: fixed; top: 0; left: 0; border: 2px solid #78c2c4; border-radius: 2px;
      background: rgb(120 194 196 / .12); pointer-events: none;
    }
    .card {
      position: fixed; top: 0; left: 0; width: 288px; padding: 12px;
      border: 1px solid #334155; border-radius: 8px; background: #0b0f17; color: #f1f5f9;
      box-shadow: 0 12px 32px rgb(0 0 0 / .4);
      font: 400 12px/1.4 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
      pointer-events: none;
    }
    .card.interactive { pointer-events: auto; }
    .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 20px; margin-bottom: 10px; }
    .title {
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      font: 500 11px/1.2 ui-monospace, "SF Mono", Menlo, Consolas, monospace; color: #78c2c4;
    }
    .close {
      display: none; flex: none; width: 24px; height: 24px; border: 0; border-radius: 4px;
      background: transparent; color: #94a3b8; font: 400 18px/1 system-ui, sans-serif; cursor: pointer;
    }
    .close:hover { background: #263142; color: #f1f5f9; }
    .interactive .close { display: block; }
    .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px 8px; }
    .stats div { display: flex; flex-direction: column-reverse; gap: 2px; min-width: 0; }
    .stats dd {
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      font: 600 18px/1.2 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
      font-variant-numeric: tabular-nums; color: #f1f5f9;
    }
    .stats dt { font-size: 11px; color: #94a3b8; }
    .actions { display: none; gap: 8px; margin-top: 12px; padding-top: 12px; border-top: 1px solid #263142; }
    .interactive .actions { display: flex; }
    .btn {
      flex: 1; height: 32px; padding: 0 10px; border: 1px solid #334155; border-radius: 4px;
      background: #151c28; color: #f1f5f9; font: 600 12px/1 ui-sans-serif, system-ui, sans-serif; cursor: pointer;
    }
    .btn:hover { background: #263142; }
    .btn.primary { border-color: #78c2c4; background: #78c2c4; color: #0b0f17; }
    .btn.primary:hover { border-color: #9ad6d8; background: #9ad6d8; }
    .banner {
      position: fixed; left: 50%; bottom: 16px; transform: translateX(-50%);
      display: flex; align-items: center; gap: 10px; max-width: calc(100vw - 32px); padding: 5px 5px 5px 14px;
      border: 1px solid #334155; border-radius: 999px; background: #0b0f17; color: #cbd5e1;
      box-shadow: 0 8px 24px rgb(0 0 0 / .35);
      font: 500 12px/1 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
      white-space: nowrap; overflow: hidden; pointer-events: auto;
    }
    .parts { display: flex; align-items: center; gap: 10px; min-width: 0; overflow: hidden; }
    .banner b { color: #f1f5f9; font-weight: 600; }
    .banner i { flex: none; width: 1px; height: 12px; background: #334155; }
    .exit {
      flex: none; height: 26px; padding: 0 12px; border: 0; border-radius: 999px;
      background: #263142; color: #f1f5f9; font: 600 12px/1 ui-sans-serif, system-ui, sans-serif; cursor: pointer;
    }
    .exit:hover { background: #334155; }
    button:focus-visible { outline: 2px solid #78c2c4; outline-offset: 2px; }
    [hidden] { display: none !important; }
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

  /* Reading text */

  const TEXT_INPUTS = /^(text|search|url|email|tel)$/;

  function textOf(el) {
    if (el.localName === "textarea") return el.value;
    if (el.localName === "input") return TEXT_INPUTS.test(el.type) ? el.value : "";
    return (typeof el.innerText === "string" ? el.innerText : el.textContent) || "";
  }

  // innerText on a big container forces layout, so keep results for a moment while the mouse moves.
  const cache = new WeakMap();
  function measure(el) {
    const isField = el.localName === "textarea" || el.localName === "input";
    const hit = !isField && cache.get(el);
    if (hit && performance.now() - hit.at < 1500) return hit;
    const text = textOf(el);
    const entry = { text, result: count(text), at: performance.now() };
    if (!isField) cache.set(el, entry);
    return entry;
  }

  function describe(el) {
    let label = el.localName;
    if (el.id) label += `#${el.id}`;
    else if (typeof el.className === "string" && el.className.trim()) label += `.${el.className.trim().split(/\s+/)[0]}`;
    return label.length > 40 ? `${label.slice(0, 39)}…` : label;
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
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

  /* Overlay */

  let ui = null;

  function buildUi() {
    const host = document.createElement("np-character-counter");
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

    const box = h("div", { class: "box", hidden: "" });
    const title = h("p", { class: "title" });
    const close = h("button", { class: "close", type: "button", "aria-label": "Close" }, "×");
    const values = {};
    const stats = h(
      "dl",
      { class: "stats" },
      ...rows(count("")).map(([key, label]) => {
        values[key] = h("dd");
        return h("div", {}, h("dt", {}, label), values[key]);
      }),
    );
    const copyCounts = h("button", { class: "btn primary", type: "button" }, "Copy counts");
    const copyText = h("button", { class: "btn", type: "button" }, "Copy text");
    const card = h(
      "div",
      { class: "card", hidden: "" },
      h("div", { class: "head" }, title, close),
      stats,
      h("div", { class: "actions" }, copyCounts, copyText),
    );
    const bannerText = h("span", { class: "parts" });
    const exit = h("button", { class: "exit", type: "button" }, "Exit");
    const banner = h("div", { class: "banner", hidden: "" }, bannerText, exit);
    root.append(box, card, banner);
    document.documentElement.append(host);

    for (const [button, getText] of [
      [copyCounts, () => summary(ui.shown.result)],
      [copyText, () => ui.shown.text],
    ]) {
      const label = button.textContent;
      button.addEventListener("click", async () => {
        const ok = await copy(getText());
        button.textContent = ok ? "Copied" : "Couldn't copy";
        setTimeout(() => (button.textContent = label), 1200);
      });
    }
    close.addEventListener("click", () => (mode === "pinned" ? unpin() : exit()));
    exit.addEventListener("click", () => exitAll());

    return { host, box, card, title, values, banner, bannerText, shown: null };
  }

  function setBanner(parts) {
    ui.bannerText.replaceChildren(
      ...parts.flatMap(([strong, rest], i) => [...(i ? [h("i")] : []), h("span", {}, h("b", {}, strong), rest)]),
    );
    ui.banner.hidden = false;
  }

  function showCounts(label, entry) {
    ui.shown = entry;
    ui.title.textContent = label;
    for (const [key, , value] of rows(entry.result)) ui.values[key].textContent = value;
    ui.card.hidden = false;
  }

  const MARGIN = 8;

  function placeCard(left, top) {
    const { offsetWidth: w, offsetHeight: hgt } = ui.card;
    left = Math.min(Math.max(left, MARGIN), innerWidth - w - MARGIN);
    top = Math.min(Math.max(top, MARGIN), innerHeight - hgt - MARGIN);
    ui.card.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
  }

  /** Card beside the cursor, flipping to the other side near the window edge. */
  function placeAtPointer() {
    const { offsetWidth: w, offsetHeight: hgt } = ui.card;
    const left = pointer.x + 16 + w > innerWidth - MARGIN ? pointer.x - 16 - w : pointer.x + 16;
    const top = pointer.y + 16 + hgt > innerHeight - MARGIN ? pointer.y - 16 - hgt : pointer.y + 16;
    placeCard(left, top);
  }

  /** Card under a rectangle, or above it if there's no room below. */
  function placeNear(rect) {
    const hgt = ui.card.offsetHeight;
    let top = rect.bottom + MARGIN;
    if (top + hgt > innerHeight - MARGIN && rect.top - MARGIN - hgt >= MARGIN) top = rect.top - MARGIN - hgt;
    placeCard(rect.left, top);
  }

  function outline(el) {
    const rect = el?.isConnected ? el.getBoundingClientRect() : null;
    if (!rect || (!rect.width && !rect.height)) {
      ui.box.hidden = true;
      return null;
    }
    Object.assign(ui.box.style, {
      transform: `translate(${rect.left - 2}px, ${rect.top - 2}px)`,
      width: `${rect.width + 4}px`,
      height: `${rect.height + 4}px`,
    });
    ui.box.hidden = false;
    return rect;
  }

  /* State */

  let mode = null; // "hover" | "pinned" | "selection"
  let target = null; // the element being counted
  let parents = []; // elements walked up from with ArrowUp, for ArrowDown to return to
  let selectionAnchor = null; // () => DOMRect, for the selection card
  const pointer = { x: 0, y: 0, seen: false };
  let frame = 0;
  let listening = null;

  /** Element under a point, looking inside open shadow roots, skipping our own overlay. */
  function elementAt(x, y) {
    let el = document.elementFromPoint(x, y);
    while (el?.shadowRoot) {
      const inner = el.shadowRoot.elementFromPoint(x, y);
      if (!inner || inner === el) break;
      el = inner;
    }
    return el && el !== ui?.host ? el : null;
  }

  function render() {
    frame = 0;
    if (!ui) return;
    if (mode === "hover") {
      if (!pointer.seen) return;
      const el = elementAt(pointer.x, pointer.y);
      if (el && el !== target) {
        target = el;
        parents = [];
      }
      if (!target) return;
      showCounts(describe(target), measure(target));
      outline(target);
      placeAtPointer();
    } else if (mode === "pinned") {
      const rect = outline(target);
      if (rect) placeNear(rect);
    } else if (mode === "selection") {
      placeNear(selectionAnchor());
    }
  }

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  /* Listeners */

  const fromOverlay = (event) => event.composedPath().includes(ui.host);

  // While inspecting, the page shouldn't react to clicks: a click pins instead of following a link.
  function holdBack(event) {
    if (fromOverlay(event)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.type === "click") {
      const el = elementAt(event.clientX, event.clientY);
      if (el) pin(el);
    }
  }

  function onMove(event) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.seen = true;
    if (mode === "hover") schedule();
  }

  function onKey(event) {
    if (event.key === "Escape") {
      if (mode === "pinned") unpin();
      else exitAll();
    } else if ((event.key === "ArrowUp" || event.key === "ArrowDown") && target && mode !== "selection") {
      if (event.key === "ArrowUp") {
        const up = target.parentElement;
        if (!up) return;
        parents.push(target);
        target = up;
      } else {
        if (!parents.length) return;
        target = parents.pop();
      }
      showCounts(describe(target), measure(target));
      if (mode === "hover") {
        outline(target);
        placeAtPointer();
      } else render();
    } else return;
    event.preventDefault();
    event.stopPropagation();
  }

  function onOutsidePointer(event) {
    if (!fromOverlay(event)) exitAll();
  }

  function listen(handlers) {
    const options = { capture: true, passive: false };
    for (const [type, handler] of handlers) addEventListener(type, handler, options);
    listening = () => {
      for (const [type, handler] of handlers) removeEventListener(type, handler, options);
    };
  }

  /* Modes */

  function startHover() {
    if (!ui) ui = buildUi();
    listen([
      ["mousemove", onMove],
      ["click", holdBack],
      ["mousedown", holdBack],
      ["mouseup", holdBack],
      ["pointerdown", holdBack],
      ["pointerup", holdBack],
      ["auxclick", holdBack],
      ["dblclick", holdBack],
      ["keydown", onKey],
      ["scroll", schedule],
      ["resize", schedule],
    ]);
    hover();
  }

  function hover() {
    mode = "hover";
    ui.card.classList.remove("interactive");
    setBanner([
      ["Hover", " to count"],
      ["Click", " to pin"],
      ["↑ ↓", " parent / child"],
      ["Esc", " to exit"],
    ]);
    schedule();
  }

  function pin(el) {
    mode = "pinned";
    target = el;
    parents = [];
    showCounts(describe(el), measure(el));
    ui.card.classList.add("interactive");
    setBanner([
      ["Pinned", ""],
      ["Click", " another element to switch"],
      ["Esc", " to unpin"],
    ]);
    render();
  }

  function unpin() {
    hover();
  }

  function exitAll() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    listening?.();
    listening = null;
    ui?.host.remove();
    ui = null;
    mode = null;
    target = null;
    parents = [];
  }

  function toggle() {
    if (mode === "hover" || mode === "pinned") exitAll();
    else {
      exitAll();
      startHover();
    }
  }

  /** Count the selected text: a page selection, the selected part of a text field, or the whole field. */
  function selection() {
    exitAll();
    let text = "";
    const field = document.activeElement;
    const isField = field?.localName === "textarea" || (field?.localName === "input" && TEXT_INPUTS.test(field.type));
    if (isField) {
      const { selectionStart: start, selectionEnd: end } = field;
      text = end > start ? field.value.slice(start, end) : field.value;
      selectionAnchor = () => field.getBoundingClientRect();
    } else {
      const sel = getSelection();
      text = sel?.toString() ?? "";
      if (!text.trim() || !sel.rangeCount) return;
      const range = sel.getRangeAt(0).cloneRange();
      selectionAnchor = () => range.getBoundingClientRect();
    }

    ui = buildUi();
    mode = "selection";
    showCounts("Selected text", { text, result: count(text) });
    ui.card.classList.add("interactive");
    listen([
      ["keydown", onKey],
      ["pointerdown", onOutsidePointer],
      ["scroll", schedule],
      ["resize", schedule],
    ]);
    render();
  }

  globalThis.__npCounter = { toggle, selection };
})();
