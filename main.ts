// Tiny Robot Coffee Buddy Art Jam — entrypoint
// Reads robot.png from this directory, validates the sealed gate
// (PNG magic, 1024x1024 IHDR, at most 1 MiB, IEND trailer), then writes the exact
// bytes to /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png) and
// verifies the written file is byte-identical to the source.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1_048_576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "robot.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.png");

if (!existsSync(sourcePath)) {
  fail(`robot.png not found next to main.ts (looked at ${sourcePath})`);
}

const bytes = readFileSync(sourcePath);

// Gate 1: PNG magic bytes.
if (bytes.length < 8 || !bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  fail("robot.png is not a PNG: magic bytes 89 50 4E 47 0D 0A 1A 0A not found");
}

// Gate 2: file size at most 1 MiB.
if (bytes.length > MAX_BYTES) {
  fail(
    `robot.png is ${bytes.length} bytes, over the 1 MiB (${MAX_BYTES} byte) limit`,
  );
}

// Gate 3: IHDR width and height both 1024 (parsed from the chunk, not the extension).
// PNG layout: 8-byte signature, then 4-byte length, 4-byte type "IHDR",
// then width (4 bytes BE) and height (4 bytes BE).
if (bytes.length < 33) {
  fail("robot.png is too short to contain an IHDR chunk");
}
const ihdrType = bytes.subarray(12, 16).toString("ascii");
if (ihdrType !== "IHDR") {
  fail(`first PNG chunk is "${ihdrType}", expected "IHDR"`);
}
const ihdrLength = bytes.readUInt32BE(8);
if (ihdrLength !== 13) {
  fail(`IHDR chunk length is ${ihdrLength}, expected 13`);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail(
    `robot.png is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`,
  );
}

// Gate 4: file ends with a complete IEND chunk (not truncated).
if (bytes.length < 12 || bytes.subarray(bytes.length - 8, bytes.length - 4).toString("ascii") !== "IEND") {
  fail("robot.png does not end with an IEND chunk — file may be truncated");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, bytes);

// Read back and verify byte-identical.
const written = readFileSync(outPath);
if (!written.equals(bytes)) {
  fail("written entry.png is not byte-identical to robot.png");
}

const sha = createHash("sha256").update(written).digest("hex");
console.log(
  `OK: entry.png ${width}x${height}, ${written.length} bytes, sha256 ${sha}`,
);
console.log(`Wrote ${outPath}`);
