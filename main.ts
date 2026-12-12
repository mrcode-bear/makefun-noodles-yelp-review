// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
// Entry for make.fun bounty u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.
// Writes exactly one line (at most 199 characters) to /output/entry.txt,
// with no trailing newline, so the character count is exact.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "★★☆☆☆ Third packet this week at 2:13 a.m., assignment due at nine, and he still ate me from the unwashed mug. The seasoning deserved a better life choice.";

// Gate checked locally with ./test.sh: 154 of 199 characters.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
