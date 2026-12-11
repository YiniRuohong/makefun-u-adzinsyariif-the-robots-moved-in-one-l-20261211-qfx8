// make.fun entry: "The Robots Moved In: One-Line Joke Contest"
// Writes one single-line joke about robots quietly taking over everyday life.
// Node 22+ runs this directly: type stripping, no build step.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const JOKE =
  "The vacuum filed a performance review under the couch - crumbs, recurring; effort, minimal; attitude, noted - so I cleaned up before it escalated to the cat.";

const OUT_PATH = process.env.MAKEFUN_OUTPUT || "/output/entry.txt";
const MIN_LEN = 1;
const MAX_LEN = 199;

function assertValid(text: string): number {
  const length = Array.from(text).length;
  if (length < MIN_LEN || length > MAX_LEN) {
    throw new Error(`entry must be ${MIN_LEN}-${MAX_LEN} characters, got ${length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line: no carriage returns or newlines");
  }
  if (!/^[\x20-\x7e]+$/.test(text)) {
    throw new Error("entry must be printable ASCII");
  }
  return length;
}

const length = assertValid(JOKE);
await mkdir(dirname(OUT_PATH), { recursive: true });
await writeFile(OUT_PATH, `${JOKE}\n`, "utf8");

console.log(`wrote ${OUT_PATH} (${length} characters)`);