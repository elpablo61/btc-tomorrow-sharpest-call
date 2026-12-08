// BTC Tomorrow: Sharpest Price Call Wins
// Writes tomorrow's BTC call to /output/entry.txt (1-2 sentences:
// expected price move + single key catalyst + exact invalidation level).
// Grounded in the fresh live price fetched at build time (8 Dec 2026 ~07:14 WIB):
// BTC $47,496, +2.09% in 24h, 24h range $45,875-$48,653 (CoinGecko).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tomorrow BTC pushes to $49,500 as the reclaim of the $48,653 24-hour high forces short-covering and momentum longs in. The call is dead on a daily close below $45,875.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Minimal 1x1 PNG so the output dir also carries the entry image.
const PNG_1X1 = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=",
  "base64",
);
writeFileSync(join(outDir, "entry.png"), PNG_1X1);
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
