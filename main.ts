// One Sentence, One Unpopular Truth — entry program (Node 22, erasable TS).
// Writes the single entry line to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Contract: one sentence, one line, copied exactly as written — no extra newline appended.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ENTRY =
  "Every Sunday at 6pm you start dreading a job you spent all week telling yourself you don't mind.";

async function main(): Promise<void> {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
