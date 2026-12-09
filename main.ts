import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "The subway doors closed on my red tie, so I rode one stop past the office holding a meeting with the platform through the glass.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
