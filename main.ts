import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One line, at most 140 characters: the funniest excuse for missing a
// deadline, in a single sentence. The humour comes from a specific, sayable
// detail — a laptop that auto-updates at 9 a.m. — and a sharp turn at the
// end, where it is not the laptop that gives up but the motivation.
// Sharper second draft: "rebooted" replaces "finished" — a concrete,
// visible moment instead of a vague one, so the punchline lands harder.
const ENTRY =
  "My laptop auto-updated at 9 a.m., and by the time it rebooted, my motivation had filed for early retirement.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644); // exact mode, regardless of umask
console.log(ENTRY);
