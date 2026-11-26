import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `The office printer is the only colleague that has never once replied 'per my last email.'`;

// Self-check: the sealed gate accepts at most 200 characters.
const MAX = 200;
if (TEXT.length < 1 || TEXT.length > MAX) {
  throw new Error(`entry length ${TEXT.length} is outside 1..${MAX}`);
}

const candidates = ["/output", "output"];
for (const dir of candidates) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, TEXT, "utf8");
    break;
  } catch {
    // fall through to the next candidate location
  }
}
