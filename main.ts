// Bitcoin Prediction Price Tomorrow — make.fun entry
// Writes one short BTC price forecast for the close of Sunday, December 6,
// 2026 (the day after entries close, 2026-12-05T14:20Z) to /output/entry.txt.
// Node 22 stdlib only. No network, no clock, no randomness: the forecast is
// a fixed, agent-authored text grounded in the live market checked at build
// time (see README for the numbers behind it).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes Sunday, December 6 at $55,200. " +
  "The NSA quantum warning flushed BTC 15% to $50,730, liquidating $2.6B and pinning RSI at 19; " +
  "capitulation lows retrace half their drop within two days, and half of the $59,640-$50,730 fall is $55,185. " +
  "Wrong if $50,730 breaks again.";

// How the number is built (live market, checked 2026-12-04 ~08:10 WIB):
// - Dec 3: BTC fell from a $59,640 high to a $50,730 low (-15%) after the
//   NSA told national-security operators to hurry post-quantum migration;
//   $2.64B of longs liquidated, Dec 3 close $51,956, RSI pinned at 19.
// - Capitulation flushes retrace about half their drop within two days.
//   Half of the $59,640 -> $50,730 fall ($8,910) is $4,455, so
//   $50,730 + $4,455 = $55,185, rounded to a clean $55,200 call.
// - $55,500 (the Nov 21 floor) caps the bounce; a fresh break of $50,730
//   kills the call, so the entry names that invalidation level outright.
// - Two more sessions (Fri Dec 4, Sat Dec 5) precede the Sunday Dec 6
//   close, and weekend tape is thin, so the bounce has room but no runway
//   to reclaim $57,300 broken support — hence $55,200, not higher.

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Self-check before writing; fail loudly otherwise.
function checkGate(text: string): void {
  if (typeof text !== "string") throw new Error("entry is not a string");
  if (text.length < 1 || text.length > 280) {
    throw new Error(`gate failed: entry is ${text.length} characters, must be 1-280`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only white space");
  }
  // The entry must name the target close and a definite dollar price.
  if (!/December 6/.test(text)) {
    throw new Error("gate failed: entry does not name the December 6 close");
  }
  if (!/\$\d{2,3},\d{3}/.test(text)) {
    throw new Error("gate failed: entry does not state a definite dollar price");
  }
  // UTF-8 round-trip check.
  const roundTripped = Buffer.from(text, "utf8").toString("utf8");
  if (roundTripped !== text) {
    throw new Error("gate failed: entry is not valid UTF-8 text");
  }
}

function main(): void {
  checkGate(ENTRY);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${ENTRY.length} characters) to ${outDir}`);
}

main();
