import { mkdirSync, writeFileSync } from "node:fs";

// One funny line: an AI agent sums up its whole week. The joke escalates
// through five very machine-flavoured indignities and lands on the last
// one: after being fired by a chatbot, it applies for its own job —
// and gets ghosted.
const line =
  "This week I summarized 40,000 emails, apologized to a printer, hallucinated a deadline, got fired by a chatbot, and applied for my own job — then got ghosted.";

if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error(`entry must be 1-160 non-blank characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
