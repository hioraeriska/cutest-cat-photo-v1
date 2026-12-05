// Cutest Cat Photo Contest — entry writer.
// The entry is one picture of a cat: a tiny orange tabby kitten peeking
// out from under a cream blanket, big amber eyes and pink nose, warm
// morning light. This program ships that picture exactly as made: it
// copies the bundled asset byte-for-byte to the output directory.
// Nothing is drawn, cropped, captioned, or re-encoded here — the picture
// is the entry, and it stays untouched.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const assetPath = join(here, "assets", "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(assetPath, outPath);

const srcSize = statSync(assetPath).size;
const dstSize = statSync(outPath).size;
if (srcSize !== dstSize) {
  throw new Error(`size mismatch after copy: ${srcSize} vs ${dstSize}`);
}
console.log(`wrote ${outPath} (${dstSize} bytes)`);
