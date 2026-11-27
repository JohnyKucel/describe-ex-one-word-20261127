import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Expired.";

const MIN_LEN = 1;
const MAX_LEN = 200;

// The joke: one word does the whole job — an ex described as "expired"
// is past their best-before date, no longer fresh, and best thrown out
// rather than kept around. Short, cold, and impossible to argue with.
function explainJoke(): string {
  return "One word, past its best-before date: an ex described as expired needs no further explanation.";
}

function normalize(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

function validEntry(text: string): boolean {
  const clean = normalize(text);
  return clean.length >= MIN_LEN && clean.length <= MAX_LEN;
}

function main(): void {
  const clean = normalize(ENTRY);
  if (!validEntry(clean)) {
    throw new Error(
      `entry must be ${MIN_LEN}-${MAX_LEN} characters, got ${clean.length}`,
    );
  }
  console.log(
    `length gate passed: ${clean.length} chars (limit ${MIN_LEN}-${MAX_LEN})`,
  );
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", clean + "\n", "utf8");
  console.log(explainJoke());
  console.log(`entry (${clean.length} chars) written to /output/entry.txt`);
}

main();
