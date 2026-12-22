// Strangest gift tag entry for make.fun
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `To: Dad. From: the smoke alarm. Thanks for finally replacing my battery; the beeping was me saying I missed you.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
