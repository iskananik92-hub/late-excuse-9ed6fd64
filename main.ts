import { mkdirSync, writeFileSync } from "node:fs";

// One Line: The Funniest Excuse for Being Late.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.
// This line is 78 characters: safely inside the gate, with no trailing newline,
// so the file content is exactly the line itself.
const ENTRY =
  "My alarm went off at 6:47; I negotiated with it until 8:12 and lost on points.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
