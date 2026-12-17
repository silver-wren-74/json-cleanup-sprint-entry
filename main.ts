// JSON Cleanup Sprint entry: writes the Node.js 22 program that is
// judged as text to /output/entry.txt.
//
// The program itself is built for the judge's order of criteria:
// correctness on every case first (first record per id survives with
// all fields intact, later duplicates dropped, negative and large
// safe-integer ids sorted numerically, empty array in -> empty array
// out), then efficiency (one Map pass, no quadratic scan), then
// clarity (plain names, comments only where they explain a choice),
// and finally output discipline (standard library only, stdout is
// exactly the resulting JSON array).
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// JSON cleanup: first record per id wins, survivors sorted by id.
// Node.js 22, standard library only.
import { readFileSync } from "node:fs";

// Read all of stdin; empty input is treated as an empty array.
const input = readFileSync(0, "utf8").trim();
const records = input ? JSON.parse(input) : [];

// One pass: index the first record seen for each id. Later
// duplicates, whatever data they carry, are dropped.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Ascending numeric order, negatives included. Compare rather than
// subtract: a.id - b.id can leave the safe-integer range when the
// ids sit at opposite extremes.
const survivors = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

// Records go back untouched, so every field is preserved.
process.stdout.write(JSON.stringify(survivors) + "\\n");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
