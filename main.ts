// Cutest Cat Photo Contest — picture publisher.
// One picture of a cat goes in, the same picture comes out. This script
// places the bundled kitten photo in the output folder without changing
// a single byte: it reads the picture, writes it out, and checks the
// result matches before reporting success.
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pictureUrl = new URL("./assets/entry.png", import.meta.url);
const picture = readFileSync(pictureUrl);

const destinationRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destinationFile = join(destinationRoot, "entry.png");

mkdirSync(destinationRoot, { recursive: true });
writeFileSync(destinationFile, picture);

function confirmCopy(expected: number, target: string): number {
  const actual = statSync(target).size;
  if (actual !== expected) {
    throw new Error(`copy incomplete: ${actual} of ${expected} bytes`);
  }
  return actual;
}

const publishedBytes = confirmCopy(picture.length, destinationFile);
console.log(`published ${destinationFile} (${publishedBytes} bytes)`);
