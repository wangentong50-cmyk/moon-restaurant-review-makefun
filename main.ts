// One-Sentence Moon Restaurant Review — make.fun entry.
// The review commits to the conceit all the way through: the food is grey
// dust on a cold rock, the view is the best in the solar system, the bill is
// a fortune, and it still books out months ahead — because the Wi-Fi password
// is, fittingly, nobody knows. One sentence, inside the 240-char gate.
// Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `The Moon's only restaurant serves grey dust on a cold rock beneath the best view in the solar system, charges a fortune for the privilege, and still books out months ahead because the Wi-Fi password is, fittingly, nobody knows.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one sentence, UTF-8, inside the competition's 240-char gate.
// Revision: header wording reviewed once more before submission; entry text unchanged.
