import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One calm line for the 3 A.M. status page: name the outage plainly,
// show a human is awake and working, and let the pager take the panic.
const line =
  "Production is down at 3 A.M.; on-call is awake, coffee is deployed, rollback is underway — the pager panicked so you don't have to.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`status line must be 1-140 characters, got ${line.length}`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(`${line.length} chars: ${line}`);
