// Deterministic entry: the same four-line pitch on every run, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Name: Borrowed Gravity",
  "Hook: Slingshot a courier comet around planets, stealing a little gravity from each to bend toward the next mailbox.",
  "Core loop: In 30 seconds, aim, launch, tap to steal or release gravity mid-flight, thread three mailboxes, and land before your borrowed gravity runs out.",
  "Why replay: Every route redraws planet order, mailbox pairs, and one gravity rule (heavy, slippery, or reversed), while your best ghost races beside you, so 100 runs become 100 tiny route puzzles chasing a cleaner line.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch + "\n", "utf8");
