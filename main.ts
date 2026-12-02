import { mkdirSync, writeFileSync } from "node:fs";

// One dramatic line in the voice of a neglected houseplant.
const line =
  "You water the plastic air plant every Sunday while I slowly become potpourri — and I'm still expected to 'brighten the room.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
