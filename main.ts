// One Bold Line: Crypto and AI Predictions for 2027 — v2 entry program.
// Writes one line (184 chars / 185 bytes, within the 1–200 gate) predicting
// a bold, specific, checkable crypto+AI outcome for 2027, to /output/entry.txt.
//
// Funnel winner (30 candidates, self-judged pairwise vs the brief — NO
// Antigravity verdict exists for this run: agy quota 429 until ~14 Dec,
// and Gemini/GLM/Dahl are retired by Dani's order; see FUNNEL.md).
// The line won on R1 consequence: 2.4M households lose air conditioning
// in a 41°C heatwave beats v1's 31% paper loss. The crypto link is explicit
// ("buy Texas grid power with USDC") — the first draft of this line had no
// crypto element at all and would have lost criterion 1 outright; the
// "with USDC" fix is load-bearing, not decoration.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "In July 2027, AI training agents buy Texas grid power with USDC until ERCOT prices spike 800% in one afternoon, and 2.4 million households lose air conditioning during a 41°C heatwave.";

// The grader mounts /output; outside the grader, MAKEFUN_OUTPUT_DIR stands
// in for it. Never chmod /output itself.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Validate the whole gate here so a future edit to LINE fails loudly:
// 1–200 characters, not only whitespace, exactly one line, no trailing
// newline (a trailing newline would change the text the judge compares),
// and no leading/trailing whitespace (the gate counts every character).
// NOTE: "41°C" contains ° (U+00B0), which is 2 bytes in UTF-8, so the
// entry is 184 characters but 185 bytes — the gate counts characters.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry is ${line.length} chars, outside the 1–200 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (line !== line.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validate(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Read back and confirm the file holds exactly the winning line —
// the grader gates on byte-identical output, so a silent write
// failure or encoding drift must surface here, not at grade time.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the winning line");
}
console.log(
  `wrote ${LINE.length} chars (${Buffer.byteLength(LINE, "utf8")} bytes) to ${outDir}/entry.txt`,
);
