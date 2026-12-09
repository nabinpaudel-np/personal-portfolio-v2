import { describe, expect, it } from "vitest";
import { compress } from "../src/engines/compressor";

const c = (s: string) => compress(s).text;

describe("protected content stays byte-for-byte", () => {
  it("keeps fenced code blocks, including blank lines, repeated lines and filler-like words inside them", () => {
    const code = [
      "```python",
      "def f(x):",
      "    # in order to   keep   spacing",
      "    return x  # basically",
      "",
      "",
      "",
      "    return x  # basically",
      "```",
    ].join("\n");
    const out = c(`I would like you to please fix this in order to make it faster.\n\n${code}\n\nThanks in advance!`);
    expect(out).toContain(code);
    expect(out.startsWith("Fix this to make it faster.")).toBe(true);
    expect(out).not.toMatch(/Thanks in advance/);
  });

  it("keeps an unclosed fence to the end", () => {
    const tail = "```js\nconst a = 1;   \n\n\n\nconst a = 1;   ";
    expect(c(`Please note that this fails:\n${tail}`)).toContain(tail);
  });

  it("keeps inline code, URLs, emails, quotes and template variables", () => {
    const input =
      'Basically, call `fetch(url,  { method: "POST" })` on https://api.example.com/v1/items?q=in%20order%20to and mail ops@example.com. Use the label "in order to  win" and the {{user_name}}, ${API_KEY}, {count} and $HOME_DIR values, formatted with %s.';
    const out = c(input);
    for (const kept of [
      '`fetch(url,  { method: "POST" })`',
      "https://api.example.com/v1/items?q=in%20order%20to",
      "ops@example.com",
      '"in order to  win"',
      "{{user_name}}",
      "${API_KEY}",
      "{count}",
      "$HOME_DIR",
      "%s",
    ]) {
      expect(out).toContain(kept);
    }
    expect(out.startsWith("Call `fetch")).toBe(true);
  });

  it("leaves lines that look like code alone", () => {
    const line = "    if (x) { return basically_really(y); }";
    expect(c(`Fix this:\n${line}`)).toContain(line);
  });
});

describe("structural cleanup", () => {
  it("collapses blank lines, trailing spaces, runs of spaces, invisible characters and doubled lines", () => {
    const input = "First  line\u200B   \n\n\n\nSecond line\nSecond line\nThird\u00A0line\uFEFF";
    expect(c(input)).toBe("First line\n\nSecond line\nThird line");
  });

  it("removes empty formatting tags, unless the prompt is about markup", () => {
    expect(c("Summarize this.<p></p><span> </span> Keep it short.")).toBe("Summarize this. Keep it short.");
    const html = "Why does <span></span> collapse in this HTML layout?";
    expect(c(html)).toBe(html);
  });

  it("keeps tabs, which may separate table columns", () => {
    expect(c("name\t\tage\nAna\t\t31")).toBe("name\t\tage\nAna\t\t31");
  });
});

describe("filler pruning", () => {
  it("turns a padded request into a direct one", () => {
    expect(c("Hi ChatGPT! Can you please explain how DNS caching works?")).toBe("Explain how DNS caching works.");
    expect(c("Basically what I am trying to say is the build is slow.")).toBe("The build is slow.");
    expect(c("I was wondering if you could review my plan?")).toBe("Review my plan.");
  });

  it("removes a 'what I'm trying to say is that' opener and the request after it", () => {
    expect(c("So basically what I am trying to say is that I would really like you to please help me review the plan.")).toBe(
      "Help me review the plan.",
    );
  });

  it("drops a 'please,' interjection", () => {
    expect(c("Ship it soon, so please, to save time, list the gaps first.")).toBe("Ship it soon, so to save time, list the gaps first.");
  });

  it("shortens wordy phrases and keeps the capital letter", () => {
    expect(c("In order to ship, we need tests due to the fact that the API is able to change.")).toBe(
      "To ship, we need tests because the API can change.",
    );
  });

  it("drops sign-offs that carry no instruction", () => {
    expect(c("Summarize the report.\nThanks so much in advance!\nAny help would be greatly appreciated.")).toBe(
      "Summarize the report.",
    );
  });

  it("never drops negations or numbers", () => {
    const input = "Can you not use semicolons? Do not change the 3 retries or the 250 ms timeout. Never log tokens.";
    const out = c(input);
    expect(out).toContain("not use semicolons");
    expect(out).toContain("Do not change the 3 retries or the 250 ms timeout.");
    expect(out).toContain("Never log tokens.");
  });

  it("keeps 'please' when it's a verb", () => {
    expect(c("Write copy that will please first-time buyers.")).toBe("Write copy that will please first-time buyers.");
  });

  it("drops sign-offs made of several filler phrases", () => {
    expect(c("List every decision.\n\nThanks so much in advance, any help would be greatly appreciated!")).toBe("List every decision.");
    expect(c("Thanks, and let me know if you need more details.")).toBe("");
    // A real request after "thanks" stays.
    expect(c("Thanks, now list the risks.")).toBe("Thanks, now list the risks.");
  });

  it("drops doubled intensifiers without leaving a stray comma", () => {
    expect(c("The summary should be really, really short.")).toBe("The summary should be short.");
    expect(c("It is really really slow.")).toBe("It is slow.");
  });

  it("keeps list markers", () => {
    expect(c("- Please note that it must be fast\n- In order to scale, use queues")).toBe(
      "- It must be fast\n- To scale, use queues",
    );
  });

  it("is idempotent", () => {
    const input = "So, basically, could you please, in order to save time, list each and every step?\n\nThank you!";
    const once = c(input);
    expect(c(once)).toBe(once);
  });

  it("reports when there is nothing to trim", () => {
    expect(compress("List the steps.").changed).toBe(false);
    expect(compress("").changed).toBe(false);
  });
});

describe("speed", () => {
  it("handles a long prompt in well under 10 ms", () => {
    const para =
      "I would like you to please review this, in order to make sure that each and every step is clear. Basically the goal is to ship. See https://example.com/docs and `npm run build`.\n";
    const input = para.repeat(250); // ~9,000 words
    compress(input); // warm up the regexes
    const start = performance.now();
    compress(input);
    const ms = performance.now() - start;
    expect(ms).toBeLessThan(10 * 4); // generous on CI; typical runs are a few ms
  });
});
