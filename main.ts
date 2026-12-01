// SPDX-License-Identifier: MIT
// Defend Your Weirdest Food Combo in One Line
// Entry program: writes one single-line defense of a strange food pairing to
// $MAKEFUN_OUTPUT_DIR/entry.txt (stdlib only, deterministic).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "A splash of soy sauce on cold vanilla ice cream isn’t sabotage, it’s seasoning — the salt drags the vanilla out of hiding, and one spoonful turns a dare into a second helping.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
