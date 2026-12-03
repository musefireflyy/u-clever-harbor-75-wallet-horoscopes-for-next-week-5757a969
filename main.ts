// Wallet Horoscopes for Next Week — entry program.
// Writes a single original horoscope line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Next week, your wallet receives a surprise airdrop worth less than the gas you spent claiming it.";

// The gate allows 1 to 140 characters and the brief caps the line at
// 20 words; refuse to emit a line that cannot be judged rather than
// writing something out of range. This line is 17 words, 97 characters.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`horoscope line is ${LINE.length} characters, cap is 140`);
}
const words = LINE.split(/\s+/).filter((w) => w.length > 0);
if (words.length > 20) {
  throw new Error(`horoscope line is ${words.length} words, cap is 20`);
}
if (LINE.includes("\n")) {
  throw new Error("horoscope must be a single line");
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars (${words.length} words) to ${dir}/entry.txt`);
