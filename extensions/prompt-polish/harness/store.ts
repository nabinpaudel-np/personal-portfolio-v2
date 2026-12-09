/* See store.html. make-images.py keeps a matching list of the shots, with the file names and sizes. */
type Shot = {
  size: [number, number];
  layout: "top" | "side" | "tile" | "marquee";
  title: string;
  sub: string;
  /** The harness page in the frame, if any. */
  page?: string;
};

const SITES = "ChatGPT, Claude, Gemini, Perplexity and DeepSeek";
const SHOTS: Record<string, Shot> = {
  polish: {
    size: [1280, 800],
    layout: "top",
    page: "showcase.html?scene=menu",
    title: "Polish rough prompts in one click",
    sub: `Or press Alt+P. Works on ${SITES}.`,
  },
  structured: {
    size: [1280, 800],
    layout: "top",
    page: "showcase.html?scene=polished",
    title: "Get a clear, structured prompt",
    sub: "A role, the task, requirements, and a slot for what only you know.",
  },
  students: {
    size: [1280, 800],
    layout: "top",
    page: "showcase.html?scene=essay",
    title: "Made for students",
    sub: "Essay and assignment prompts show what to fill in for a better answer.",
  },
  compress: {
    size: [1280, 800],
    layout: "top",
    page: "showcase.html?scene=compress",
    title: "Trim filler, save tokens",
    sub: "Code, links and numbers stay exactly as you wrote them.",
  },
  private: {
    size: [1280, 800],
    layout: "side",
    page: "popup.html",
    title: "Private by default",
    sub: "Polish and Compress run in your browser, with no account and no server. Your own AI key is optional.",
  },
  tile: { size: [440, 280], layout: "tile", title: "Prompt Polish", sub: "& Token Saver" },
  // The store asks for little or no text on promo tiles: the name only.
  marquee: { size: [1400, 560], layout: "marquee", page: "showcase.html?scene=menu", title: "Prompt Polish", sub: "& Token Saver" },
};

const shot = SHOTS[new URLSearchParams(location.search).get("shot") ?? ""] ?? SHOTS.polish!;
const [width, height] = shot.size;
const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

Object.assign(document.body.style, { width: `${width}px`, height: `${height}px` });
document.documentElement.style.height = `${height}px`;
document.body.dataset.layout = shot.layout;
byId("title").textContent = shot.title;
byId("sub").textContent = shot.sub;
// The large icon is drawn by make-images.py; the dev server only has the 128px one.
const logo = byId<HTMLImageElement>("logo");
logo.onerror = () => (logo.src = "/icon/128.png");

const frame = byId("frame");
const page = byId<HTMLIFrameElement>("page");

/** Shows a `w`×`h` page at `scale`, its frame's top left corner at (x, y). */
function place(w: number, h: number, scale: number, x: number, y: number) {
  Object.assign(page.style, { width: `${w}px`, height: `${h}px`, transform: `scale(${scale})` });
  Object.assign(frame.style, { left: `${x}px`, top: `${y}px`, width: `${w * scale}px`, height: `${h * scale}px` });
}

if (!shot.page) {
  frame.remove();
} else if (shot.layout === "side") {
  // The popup is as tall as its content: measure it once it has rendered.
  place(320, 1, 1, 0, 0);
  page.src = `/${shot.page}`;
  page.addEventListener("load", () => {
    const timer = setInterval(() => {
      const root = page.contentDocument?.getElementById("root");
      if (!root?.firstElementChild) return;
      clearInterval(timer);
      const h = page.contentDocument!.documentElement.scrollHeight;
      const scale = Math.min(1.05, (height - 80) / h);
      place(320, h, scale, width - 320 * scale - 170, (height - h * scale) / 2);
    }, 50);
  });
} else {
  // The showcase is a fixed 740×503 chat page.
  const scale = shot.layout === "marquee" ? 0.86 : 1.2;
  const x = shot.layout === "marquee" ? width - 740 * scale - 80 : (width - 740 * scale) / 2;
  const y = shot.layout === "marquee" ? (height - 503 * scale) / 2 : 172;
  place(740, 503, scale, x, y);
  page.src = `/${shot.page}`;
}
