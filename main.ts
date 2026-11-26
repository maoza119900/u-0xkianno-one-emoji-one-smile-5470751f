// One Emoji, One Smile — u-0xkianno-one-emoji-one-smile-5470751f
//
// Writes exactly one emoji, and nothing else, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// The entry: U+1F917 Hugging Face, a smiling face with open arms offering
// a hug — warm at first glance, universal, and friendly without intimacy,
// so it reads as a smile offered to a stranger.
//
// Deterministic by design: the emoji is a fixed constant. No clock, no
// randomness, no network, no file reads. Two runs produce byte-identical
// output.
//
// Node 22, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: exactly one emoji, U+1F917 Hugging Face.
const ENTRY = "\u{1F917}";

// The gate requires 1 to 8 characters of UTF-8 text, not only whitespace.
// Check before writing so a bad entry can never be shipped silently.
// No trailing newline is written: the file holds exactly one emoji and
// nothing else, so entry.txt is 4 bytes long.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 8) {
  throw new Error(`entry must be 1-8 characters, got ${chars.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
