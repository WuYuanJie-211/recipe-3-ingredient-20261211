import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Cube firm tofu, toss with soy sauce and dark brown sugar, then sear undisturbed in a dry nonstick skillet until the sugar blisters into a smoky lacquer.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry length ${entry.length} outside gate 1-160`);
}

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");
chmodSync(outPath, 0o644);

const written = readFileSync(outPath, "utf8");
if (written !== entry + "\n" || (statSync(outPath).mode & 0o777) !== 0o644) {
  throw new Error("output verification failed");
}
