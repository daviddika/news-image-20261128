// main.ts — news-image-20261128 entry publisher.
// The entry image is the entry.png shipped beside this file. This program
// checks it against the competition's limits (whole PNG, at most 1 MiB,
// at most 1024x1024) and writes it to $MAKEFUN_OUTPUT_DIR/entry.png
// (default /output/entry.png). Node 22, standard library only, no network,
// deterministic: the same input bytes always produce the same output bytes.
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ONE_MIB = 1024 * 1024;
const MAX_SIDE = 1024;
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const IHDR = Buffer.from('IHDR');
const IEND = Buffer.from('IEND');

const here = new URL('.', import.meta.url).pathname;
const inputPath = join(here, 'entry.png');
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const outputPath = join(outputDir, 'entry.png');

const image = readFileSync(inputPath);
if (image.length === 0) throw new Error('entry.png is empty');
if (image.length > ONE_MIB) {
  throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB cap`);
}
if (image.length < 33 || !image.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error('entry.png is not a PNG (bad signature)');
}
// The first chunk must be IHDR with its 13-byte header, so the width and
// height below come from a real header rather than a stray byte sequence.
if (image.readUInt32BE(8) !== 13 || !image.subarray(12, 16).equals(IHDR)) {
  throw new Error('entry.png has no valid IHDR first chunk');
}
// The file must end with a complete IEND chunk: zero length, "IEND", CRC.
const trailer = image.subarray(image.length - 12);
if (trailer.readUInt32BE(0) !== 0 || !trailer.subarray(4, 8).equals(IEND)) {
  throw new Error('entry.png is truncated (no IEND trailer)');
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width === 0 || height === 0) throw new Error('entry.png has a zero side');
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, image);
if (statSync(outputPath).size !== image.length) {
  throw new Error('output size mismatch after copy');
}
console.log(`OK: entry.png ${width}x${height}, ${image.length} bytes -> ${outputPath}`);
