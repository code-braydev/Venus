// Prints the CHANGELOG.md section of the given version.
import { readFileSync } from "node:fs";

const version = process.argv[2];
const lines = readFileSync("CHANGELOG.md", "utf8").split(/\r?\n/);
const start = lines.findIndex((line) => line.startsWith(`## [${version}]`));

if (start === -1) {
  console.error(`CHANGELOG.md has no "## [${version}]" section`);
  process.exit(1);
}

const end = lines.findIndex((line, i) => i > start && line.startsWith("## ["));
const body = lines.slice(start + 1, end === -1 ? undefined : end);

console.log(body.join("\n").trim());
