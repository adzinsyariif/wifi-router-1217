import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I die at 11:47, mid-climax, every night because that's when your fridge and microwave start couples therapy and I refuse to keep taking sides.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const targets = ["/output/entry.txt", join(scriptDir, "output", "entry.txt")];

let written = false;
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
    written = true;
    break;
  } catch {
    // Fall through to the script-relative output folder.
  }
}

if (!written) {
  throw new Error("could not write entry.txt");
}
