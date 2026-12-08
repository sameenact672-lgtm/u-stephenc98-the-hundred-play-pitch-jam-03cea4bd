import { mkdirSync, writeFileSync } from "node:fs";

const pitchLine = "A pre-mortem button for any plan: before you spend a dollar, it names the three likeliest ways you'll fail and the cheapest test that proves each one wrong";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitchLine, "utf8");
console.log(pitchLine);
