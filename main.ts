import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I didn't miss the deadline — I hallucinated a later one and defended it with total confidence.";

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", EXCUSE, "utf8");
}

main();
