/**
 * Text counts, shared by the popup and the on-page inspector (loaded as a classic script in both).
 *
 * Characters are counted the way people see them (grapheme clusters), so an emoji, an accented
 * letter or a Devanagari conjunct counts once. Words and sentences use the browser's own
 * segmenter, which also handles languages written without spaces (Chinese, Japanese, Thai).
 */
(() => {
  if (globalThis.npTextStats) return;

  // Past this many UTF-16 units the segmenter gets slow; use a quicker estimate instead.
  const SEGMENTER_LIMIT = 300_000;
  const segmenter = (granularity) =>
    typeof Intl.Segmenter === "function" ? new Intl.Segmenter(undefined, { granularity }) : null;
  const graphemes = segmenter("grapheme");
  const words = segmenter("word");
  const sentences = segmenter("sentence");
  const HAS_LETTER = /[\p{L}\p{N}]/u;

  function countGraphemes(text) {
    if (!graphemes || text.length > SEGMENTER_LIMIT) return [...text].length;
    let n = 0;
    for (const _ of graphemes.segment(text)) n++;
    return n;
  }

  function countWords(text) {
    if (!words || text.length > SEGMENTER_LIMIT) {
      return (text.match(/[\p{L}\p{M}\p{N}]+(?:['’.\-][\p{L}\p{M}\p{N}]+)*/gu) || []).length;
    }
    let n = 0;
    for (const s of words.segment(text)) if (s.isWordLike) n++;
    return n;
  }

  function countSentences(text) {
    if (!sentences || text.length > SEGMENTER_LIMIT) {
      return (text.match(/[^.!?。！？।]+(?:[.!?。！？।]+|$)/g) || []).filter((s) => HAS_LETTER.test(s)).length;
    }
    let n = 0;
    for (const s of sentences.segment(text)) if (HAS_LETTER.test(s.segment)) n++;
    return n;
  }

  function count(text = "") {
    const wordCount = countWords(text);
    return {
      characters: countGraphemes(text),
      noSpaces: countGraphemes(text.replace(/\s+/g, "")),
      words: wordCount,
      sentences: countSentences(text),
      paragraphs: text.split("\n").filter((line) => line.trim()).length,
      readingMinutes: wordCount / 230, // a typical silent reading speed
    };
  }

  function readingTime(minutes) {
    if (!minutes) return "0 min";
    if (minutes < 1) return "< 1 min";
    return `${Math.round(minutes).toLocaleString()} min`;
  }

  const format = (n) => n.toLocaleString();

  /** Every count, formatted for display, in display order. */
  function rows(result) {
    return [
      ["characters", "Characters", format(result.characters)],
      ["noSpaces", "No spaces", format(result.noSpaces)],
      ["words", "Words", format(result.words)],
      ["sentences", "Sentences", format(result.sentences)],
      ["paragraphs", "Paragraphs", format(result.paragraphs)],
      ["readingMinutes", "Reading time", readingTime(result.readingMinutes)],
    ];
  }

  /** Plain-text summary for the clipboard. */
  function summary(result) {
    return rows(result)
      .map(([key, label, value]) => `${key === "noSpaces" ? "Characters (no spaces)" : label}: ${value}`)
      .join("\n");
  }

  globalThis.npTextStats = { count, rows, summary };
})();
