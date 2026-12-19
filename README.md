[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/pimeen-cloud/ol-jsoncleanup-entry/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/pimeen-cloud/ol-jsoncleanup-entry/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup Sprint — One Program, Perfect Output

Entry for the make.fun bounty
[JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

## What this repository does

`main.ts` is a plain-JavaScript program (Node.js 22, standard library
only) that writes a single text to `entry.txt` in the output
directory (`$MAKEFUN_OUTPUT_DIR`, or `/output` when that variable is
unset). That text is the entry itself: the source code of a small
Node.js program that performs the JSON cleanup task.

## How the entry program works

The written program:

1. Reads all of stdin and parses it as a JSON array of records.
   Whitespace and newlines anywhere in the input are fine, and an
   empty array simply produces an empty array.
2. Makes one pass over the records, indexing them in a `Map` keyed
   by `id`. Only the first record seen for each id is stored, so a
   later duplicate — even one carrying different data — is dropped.
   Because `Map` keys compare with SameValueZero, `-0` and `0` count
   as the same id.
3. Sorts the surviving records once, by ascending numeric id. The
   comparator compares ids directly (`a.id < b.id ? -1 : ...`)
   instead of subtracting them or relying on the default string
   sort, so negative ids and large safe-integer ids order correctly
   and exactly.
4. Writes exactly the resulting JSON array to stdout — no logging,
   no extra noise.

Records are never rebuilt, copied field by field, or mutated: the
objects produced by `JSON.parse` go straight to `JSON.stringify`,
so every field, including nested objects and arrays, is preserved
with its original order.

The whole approach is one linear pass plus one sort:
O(n log n) time, O(n) extra space, and no quadratic rescans.

## Verification

The entry program was exercised locally with Node by feeding it
JSON on stdin and checking stdout exactly, covering:

- the empty array (`[]` in, `[]` out);
- duplicate ids whose later copies carry different data (the first
  record survives untouched);
- negative ids, `0`, and `-0` (numeric order; `-0`/`0` deduplicated
  as one id);
- large safe-integer ids near `Number.MAX_SAFE_INTEGER` and
  `Number.MIN_SAFE_INTEGER`;
- extra nested fields (objects, arrays, strings, booleans, null)
  preserved in order;
- unsorted input with irregular whitespace and newlines;
- a 200,000-record input with duplicates, timed to confirm it runs
  comfortably fast.

## License

MIT — see [LICENSE](LICENSE).
