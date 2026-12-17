# JSON Cleanup Sprint Entry

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/silver-wren-74/json-cleanup-sprint-entry/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/silver-wren-74/json-cleanup-sprint-entry/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

One-pass Map dedupe with an overflow-safe numeric sort for the JSON
Cleanup Sprint: a 935-byte Node.js 22 standard-library program that
reads a JSON array from stdin, keeps the first record per id, sorts
survivors by ascending numeric id (negatives and large safe integers
included), and writes exactly the resulting JSON array to stdout with
every field preserved. Verified on 7 cases (empty array, empty stdin,
duplicates carrying different data, nested/unicode fields, id
extremes at ±9007199254740991) and on 1,000,000 records deduplicated
to 500,000 sorted survivors in 0.94s. `main.ts` writes the program
text to `/output/entry.txt`.
