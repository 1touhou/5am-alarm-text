import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "It's 5 a.m., the moon just clocked out and left your name on the incident report.";

function validate(text: string): void {
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 140) {
    throw new Error(`line must be 1-140 characters, got ${charCount}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001f\u007f]/u.test(text)) {
    throw new Error("line must not contain control characters");
  }
  if (!text.endsWith(".")) {
    throw new Error("line must end with a period");
  }
}

validate(line);

const outputPath = process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });

const payload = Buffer.from(line + "\n", "utf8");
writeFileSync(outputPath, payload);

const written = readFileSync(outputPath);
if (!written.equals(payload)) {
  throw new Error("read-back verification failed: bytes differ");
}

console.log(line);
