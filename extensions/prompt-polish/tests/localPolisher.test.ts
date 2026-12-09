import { describe, expect, it } from "vitest";
import { detectIntent, polishLocal } from "../src/engines/localPolisher";

describe("intent", () => {
  it.each([
    ["write cold email for my saas", "email"],
    ["fix this TypeError in my react component", "coding"],
    ["write a python script to rename files", "coding"],
    ["write a blog post about python for beginners", "writing"],
    ["write a script for my youtube video", "writing"],
    ["give me ideas for a podcast name", "brainstorming"],
    ["compare postgres and mongodb for analytics", "analysis"],
    ["what should I cook tonight", "general"],
    ["I want to generate poster for case of hookah for 50% off.", "visual"],
    ["I need a logo for my bakery", "visual"],
    ["image of a cat astronaut over Kathmandu", "visual"],
    ["analyze this image and tell me what's wrong with the layout", "analysis"],
    ["write a caption for my photo of the beach", "writing"],
    ["how do I make a poster in canva", "general"],
    ["write me essay", "essay"],
    ["do this assignment", "assignment"],
    ["do my physics homework", "assignment"],
    ["I want to learn sql", "study"],
    ["help me study for my biology exam", "study"],
  ])("%s → %s", (text, intent) => {
    expect(detectIntent(text)).toBe(intent);
  });
});

describe("General Structured", () => {
  it("matches the spec's cold email example", () => {
    expect(polishLocal("write cold email for my saas").text).toBe(
      [
        "Act as an expert B2B SaaS copywriter.",
        "",
        "Task: Write a cold outreach email for my SaaS product.",
        "",
        "Requirements:",
        "- Keep it under 120 words with a compelling, low-friction subject line.",
        "- Focus on a clear pain point, specific value proposition, and a single soft call-to-action.",
        "- Avoid generic buzzwords and fluff.",
        "",
        "Context / Details to incorporate:",
        "[Add your product name, target audience, and key benefit here]",
      ].join("\n"),
    );
  });

  it("uses the coding template for coding prompts", () => {
    const out = polishLocal("my python function throws KeyError when the dict is empty").text;
    expect(out).toMatch(/^Act as a senior Python engineer\./);
    expect(out).toContain("Find the root cause before suggesting a fix.");
  });

  it("keeps a long or multi-line prompt word for word", () => {
    const input = "Summarize this meeting:\n- Budget is $40k\n- Launch moved to March";
    expect(polishLocal(input).text).toContain(`Task:\n${input}`);
  });

  it("doesn't wrap an already polished prompt again", () => {
    const once = polishLocal("write a landing page headline").text;
    expect(polishLocal(once).changed).toBe(false);
  });
});

describe("modes", () => {
  it("Step-by-Step Reasoning lists an approach", () => {
    expect(polishLocal("how many weeks until launch if we ship 3 features a week", "reasoning").text).toContain(
      "2. Work through it step by step, showing your reasoning.",
    );
  });

  it("Concise & Direct keeps the request first", () => {
    const out = polishLocal("difference between tcp and udp", "concise").text;
    expect(out.startsWith("Difference between tcp and udp.")).toBe(true);
    expect(out).toContain("no preamble");
  });

  it("Coding / Debug works on any prompt", () => {
    expect(polishLocal("make a todo app", "coding").text).toMatch(/^Act as a senior software engineer\./);
  });
});

describe("task line", () => {
  it.each([
    ["I want to generate poster for case of hookah for 50% off.", "Generate a poster for case of hookah for 50% off."],
    ["I need a logo for my bakery", "Create a logo for my bakery."],
    ["image of a cat astronaut over Kathmandu", "Create an image of a cat astronaut over Kathmandu."],
    ["I want to learn sql", "Help me learn SQL."],
    ["Hi! can you please write cold email for my saas? thanks", "Write a cold outreach email for my SaaS product."],
    ["write me essay", "Write an essay on [your topic]."],
  ])("%s", (input, task) => {
    expect(polishLocal(input).text).toContain(`Task: ${task}`);
  });

  it("turns 'I want to know' into a request to explain", () => {
    expect(polishLocal("I want to know how DNS caching works", "concise").text.startsWith("Explain how DNS caching works.")).toBe(true);
  });
});

describe("visual design", () => {
  const poster = "I want to generate poster for case of hookah for 50% off.";

  it("briefs a promo poster around the offer, with slots for the rest", () => {
    const out = polishLocal(poster).text;
    expect(out).toMatch(/^Act as an expert graphic designer for retail promotions\./);
    expect(out).toContain('Make the offer the hero: "50% OFF" in large, bold type');
    expect(out).toContain("Spell every word on the poster exactly as given.");
    expect(out).toContain("Fill in before sending:\n- Brand or business name: [name]");
    expect(out).toContain("- Size: [e.g. A4 print");
    expect(out).not.toContain("to incorporate");
  });

  it("checks for blank slots before making anything, and says examples aren't choices", () => {
    for (const [input, thing] of [
      [poster, "poster"],
      ["design a logo for my bakery", "logo"],
      ["generate an image of a fox in the snow", "image"],
    ]) {
      const out = polishLocal(input!).text;
      const check = out.indexOf(`Before you make the ${thing}:`);
      expect(check).toBeGreaterThan(0);
      expect(check).toBeLessThan(out.indexOf("Requirements:"));
      expect(out).toContain("even if it shows examples, so don't pick one for me");
      expect(out).toContain(`don't make the ${thing} yet`);
      expect(out).toContain('reply "skip" to let you choose');
    }
  });

  it("Concise gives design tips, not 'answer directly'", () => {
    const out = polishLocal(poster, "concise").text;
    expect(out).toContain("Keep it simple:");
    expect(out).toContain('Make "50% OFF" the biggest, boldest text.');
    expect(out).not.toContain("Answer directly");
  });
});

describe("students", () => {
  it("asks for what an essay needs", () => {
    const out = polishLocal("write me essay").text;
    expect(out).toContain("Fill in before sending:");
    for (const slot of ["Subject and level:", "Essay question:", "Length:", "Citation style:", "My own view or ideas (optional):"]) {
      expect(out).toContain(slot);
    }
    expect(out).toContain("Don't invent sources, quotes, or statistics.");
  });

  it("tells the assistant to ask for unfilled slots first, with 'skip' for a general answer", () => {
    for (const input of ["write me essay", "do this assignment", "I want to learn sql", "do research on volcanoes", "write an assignment on supply chains"]) {
      const out = polishLocal(input).text;
      expect(out.endsWith("If everything is filled in, go ahead.")).toBe(true);
      expect(out).toContain("is a blank I haven't filled in, even if it shows examples");
      expect(out).toContain('reply "skip" to get a general answer');
    }
  });

  it("briefs a research request, with the topic, sources and slots", () => {
    const out = polishLocal("do research on topic of Use of Photothynsesis").text;
    expect(out).toMatch(/^Act as an expert biology researcher and tutor\./);
    expect(out).toContain("Task: Research this topic: Use of Photothynsesis.");
    expect(out).toContain("Don't invent sources, quotes, or statistics");
    for (const slot of ["What it's for:", "My level:", "Length:", "Citation style (optional):"]) expect(out).toContain(slot);
    expect(out.endsWith("If everything is filled in, go ahead.")).toBe(true);
  });

  it.each([
    ["research about climate change", "Research this topic: climate change."],
    ["can you please do some research on the french revolution", "Research this topic: the french revolution."],
    ["do research on the topic of AI in healthcare", "Research this topic: AI in healthcare."],
    ["do research", "Research this topic: [your topic]."],
  ])("research task: %s", (input, task) => {
    expect(polishLocal(input).text).toContain(`Task: ${task}`);
  });

  it("leaves market and user research to the analysis template", () => {
    expect(polishLocal("do market research on meal kits").intent).toBe("analysis");
  });

  it("treats an assignment on a topic as writing, not questions to work through", () => {
    const out = polishLocal("do assignemt of diigtal marketing tools in age of AI").text;
    expect(out).toMatch(/^Act as an expert marketing writer and academic tutor\./);
    expect(out).toContain("Task: Write an assignment on diigtal marketing tools in age of AI.");
    expect(out).toContain("an introduction, sections with clear headings, and a conclusion");
    expect(out).not.toContain("practice questions");
    expect(polishLocal("do my marketing assignment about tiktok ads").text).toContain("Task: Write a marketing assignment on tiktok ads.");
    expect(polishLocal("do assignemt of diigtal marketing tools", "concise").text).toContain("Return only the assignment");
  });

  it("reads misspelled school words", () => {
    expect(polishLocal("write me esay on climate").text).toContain("Task: Write an essay on climate.");
    expect(polishLocal("do assignemt").text).toContain("Task: Help me complete this assignment");
    expect(polishLocal("do my assignments").text).toContain("Task: Help me complete this assignment");
    expect(polishLocal("reserch about volcanoes").intent).toBe("research");
  });

  it("makes the essay question optional when the prompt already names the topic", () => {
    const out = polishLocal("write me essay on ethical use of ai in digital day and age").text;
    expect(out).toContain("Task: Write an essay on ethical use of AI in digital day and age.");
    expect(out).toContain("Essay question (optional): [paste it exactly, if your teacher gave one]");
  });

  it("Concise asks for missing details too", () => {
    expect(polishLocal("write me essay", "concise").text).toMatch(/ask me for it before answering; I can reply "skip"/);
  });

  it("keeps an essay topic and picks up the subject", () => {
    const out = polishLocal("write an essay on climate change for my english class").text;
    expect(out).toMatch(/^Act as an expert English writer and academic tutor\./);
    expect(out).toContain("Task: Write an essay on climate change for my english class.");
  });

  it("turns 'do this assignment' into a tutoring request with a slot for the questions", () => {
    const out = polishLocal("do my physics homework").text;
    expect(out).toMatch(/^Act as a patient physics tutor\./);
    expect(out).toContain("Task: Help me complete this assignment, and make sure I understand each answer.");
    expect(out).toContain("show the working step by step");
    expect(out).toContain("The assignment: [paste the questions or the brief exactly as given]");
  });

  it("doesn't ask for the questions when they're already pasted", () => {
    const out = polishLocal("solve these questions:\n1. 2x + 3 = 11\n2. Factor x^2 - 9").text;
    expect(out).toContain("Task:\nsolve these questions:\n1. 2x + 3 = 11");
    expect(out).not.toContain("The assignment: [paste");
  });

  it("checks understanding when learning, and targets the exam when revising", () => {
    expect(polishLocal("I want to learn sql").text).toContain("ask me one short question to check I've understood");
    expect(polishLocal("help me study for my biology exam").text).toContain("Exam date and topics:");
  });
});

describe("polishing twice", () => {
  it.each([
    ["difference between tcp and udp", "concise"],
    ["I want to generate poster for case of hookah for 50% off.", "concise"],
    ["write me essay", "concise"],
    ["write me essay", "general"],
    ["do this assignment", "general"],
  ] as const)("%s (%s) isn't wrapped again", (input, mode) => {
    const once = polishLocal(input, mode).text;
    expect(polishLocal(once, mode).changed).toBe(false);
  });
});
