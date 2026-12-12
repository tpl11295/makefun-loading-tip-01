import { mkdirSync, writeFileSync } from "node:fs";

// Mechanism: fake-helpful reassurance that reverses. The spare key is
// "safe" for the worst possible reason: its owner hid it too well.
// Second person, one clean turn, a small familiar adult indignity.
// "Perfectly" does the fake-helpful work; the dash lands the reversal.
const line =
  "Tip: Your spare key is perfectly safe — even you don't know where you hid it.";

// Guard: the gate is 1-160 characters and the brief caps the tip at
// 25 words, so fail loudly here instead of shipping an invalid entry.
const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 160 || words > 25) {
  throw new Error(`entry is ${line.length} chars / ${words} words, gate needs 1-160 chars and at most 25 words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
