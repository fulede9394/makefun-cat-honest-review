// Your Cat's Honest Review of You — one-line entry writer.
//
// Writes the review to /output/entry.txt. The review is a single line of at
// most 120 characters, in the cat's voice: a star-rating verdict on its
// human covering the food service, the locked doors, the 3am zoomies and
// the laptop that is now a bed.

import { promises as fsp } from "node:fs";
import path from "node:path";

const entryConfig = {
  outDir: "/output",
  fileName: "entry.txt",
  maxChars: 120,
  review:
    "Food: on time. Doors: locked. So at 3am I rated his face with my zoomies. Three stars, would nap on his laptop again.",
};

// The gate counts characters, so count code points, not UTF-16 units.
function validate(text: string, cap: number): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("entry is empty");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const size = [...trimmed].length;
  if (size < 1 || size > cap) {
    throw new Error(`entry is ${size} characters, outside the 1-${cap} range`);
  }
  return trimmed;
}

async function main(): Promise<void> {
  const text = validate(entryConfig.review, entryConfig.maxChars);
  await fsp.mkdir(entryConfig.outDir, { recursive: true });
  // A trailing newline keeps entry.txt a well-formed text file; the gate counts it within the 120 cap.
  await fsp.writeFile(
    path.join(entryConfig.outDir, entryConfig.fileName),
    text + "\n",
    "utf8",
  );
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
