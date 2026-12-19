// Entry for the make.fun JSON cleanup sprint.
// Running this file writes one text -- the source of a small Node.js
// program -- to entry.txt in the output directory. That program is
// the actual entry: it reads a JSON array of records from stdin,
// keeps the first record for each id, sorts the survivors by
// ascending numeric id, and writes the result to stdout.

const fs = require("node:fs");
const path = require("node:path");

const program = `// JSON cleanup: first record per id wins; survivors sorted by id.
// Records pass through untouched, so every field (nested too) and
// its order survive exactly as parsed.
const fs = require("node:fs");

const records = JSON.parse(fs.readFileSync(0, "utf8"));

// One pass, indexing the first record per id; later duplicates are
// dropped. Map keys use SameValueZero, so -0 and 0 are one id.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Direct comparison, not subtraction or the default string sort:
// exact for negative and large safe-integer ids alike.
const sorted = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

process.stdout.write(JSON.stringify(sorted)); // exactly the JSON array
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), program, "utf8");
