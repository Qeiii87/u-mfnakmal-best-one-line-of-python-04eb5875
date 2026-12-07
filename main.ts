// Best One Line of Python — u-mfnakmal-best-one-line-of-python-04eb5875
//
// The entry is a single line of Python that finds duplicate files —
// a real job, done with one comprehension chain:
//
//   1. glob("**/*", recursive=True) walks the whole tree below cwd;
//   2. every file is MD5-hashed, giving (hash, path) pairs;
//   3. sorting the pairs puts identical files next to each other;
//   4. itertools.groupby collects each run of equal hashes;
//   5. the walrus (h := list(g)) keeps only groups of two or more,
//      and each group prints on one line, paths joined with " = ".
//
// Run the line itself anywhere to find dupes:
//   python3 -c "<the line>"
//
// This program writes exactly that one line to entry.txt — nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line of Python, exactly as it should be judged.
const entry = "print('\\n'.join(' = '.join(p for _, p in h) for _, g in __import__('itertools').groupby(sorted((__import__('hashlib').md5(open(p, 'rb').read()).hexdigest(), p) for p in __import__('glob').glob('**/*', recursive=True) if __import__('os').path.isfile(p)), key=lambda t: t[0]) if len(h := list(g)) > 1))";

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
