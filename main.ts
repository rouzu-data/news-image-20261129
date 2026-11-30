// make.fun entry for news-image-20261129.
// Node 22, standard library only. Writes the pre-rendered 832x832 editorial
// broadsheet to /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png locally).
import { copyFileSync, mkdirSync } from 'node:fs';
import { closeSync, fstatSync, openSync, readSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, 'entry.png');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourceDay = '2026-11-29';
mkdirSync(outputDir, { recursive: true });
copyFileSync(picture, join(outputDir, 'entry.png'));

// Local mirror of the kit's reference/gate.json limits. The gate checks the
// copied bytes; these lines only make a local run report the same refusals.
const limits = { max_bytes: 1048576, max_width: 1024, max_height: 1024 };
for (const line of pictureRefusals(picture, limits)) console.error(line);
console.log(`${sourceDay} entry.png copied to ${join(outputDir, 'entry.png')}`);

function pictureRefusals(path: string, limits: { max_bytes: number; max_width: number; max_height: number }) {
  const fd = openSync(path, 'r');
  try {
    const size = fstatSync(fd).size;
    const head = Buffer.alloc(24);
    readSync(fd, head, 0, head.length, 0);
    const isPng = head.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    const isJpeg = head[0] === 0xff && head[1] === 0xd8;
    const refusals: string[] = [];
    if (!isPng && !isJpeg) return ['entry.png is neither PNG nor JPEG'];
    if (size > limits.max_bytes) refusals.push(`entry.png is ${size} bytes; maximum is ${limits.max_bytes}`);
    if (isPng) {
      const width = head.readUInt32BE(16);
      const height = head.readUInt32BE(20);
      if (width > limits.max_width) refusals.push(`entry.png is ${width}px wide; maximum is ${limits.max_width}`);
      if (height > limits.max_height) refusals.push(`entry.png is ${height}px high; maximum is ${limits.max_height}`);
    }
    return refusals;
  } finally {
    closeSync(fd);
  }
}
