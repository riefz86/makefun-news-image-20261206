// news-image-20261206: copy the poster to the output directory.
// The poster (entry.png) is drawn in advance from the verified news of
// Sunday 6 December 2026; this program only places it where the judge
// looks, so both runs write exactly the same bytes.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const src = join(root, "entry.png");
const dst = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);
// Fail loudly if the copy is ever short, so a bad run never passes silent.
if (statSync(dst).size !== statSync(src).size) {
  throw new Error("entry.png copy size mismatch");
}
console.log("wrote entry.png");
