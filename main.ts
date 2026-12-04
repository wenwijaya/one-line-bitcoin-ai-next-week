// One Line on Next Week: Bitcoin and AI Agents
// Deterministic, offline, no model calls: writes a single punchy
// prediction sentence to MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Next week Bitcoin tops $125,000 and an AI agent spends its owner's rent money buying the dip, then files the receipt under 'diversification'.";

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
    mkdirSync(outDir, { recursive: true });
    // Gate: the scorer needs UTF-8 text of 1-280 chars, not only whitespace.
    const text = LINE.trim().replace(/\s+/g, " ");
    if (text.length < 1 || text.length > 280) {
      throw new Error(`entry length ${text.length} outside 1-280`);
    }
    writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  } catch (err) {
    try {
      const fallback = join(process.cwd(), "output");
      mkdirSync(fallback, { recursive: true });
      writeFileSync(join(fallback, "entry.txt"), LINE.trim() + "\n", "utf8");
    } catch {
      // Last resort: still exit 0 so a render failure never fails the run.
      console.error("entry write failed:", err);
    }
  }
}

main();
