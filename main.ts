// Call the Bitcoin number — entry writer.
//
// Writes exactly one file, entry.txt, to $MAKEFUN_OUTPUT_DIR
// (default /output). Deterministic: no network, no clock, no
// randomness. Plain JavaScript in a .ts file so the grader's
// node22 can run it directly with `node main.ts`.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One definite Bitcoin price for 00:00 UTC on 8 December 2026,
// plus one sentence of reasoning. 225 characters, no trailing
// newline, so the scorer's 1-280 character check passes cleanly.
//
// Grounding (verified live 2026-12-06 ~00:56 UTC): BTC $43,142,
// 24h -2.98%; Dec 5 flush low $40,833; Dec 4 close $45,500 is now
// breakdown overhead; the sell-off was quantum-computing fears
// plus a ~$3.8B liquidation cascade. The call: dip buyers defend
// the flush low, shorts cover into the bounce, and the bounce
// stalls just short of the $45,500 cap.
const ENTRY =
  "Bitcoin closes at $44,600 at 00:00 UTC on 8 December 2026. " +
  "Dip buyers defend the $40,833 flush low as quantum-driven panic " +
  "selling exhausts itself, and short-covering lifts price toward " +
  "the $45,500 breakdown cap, which holds.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
