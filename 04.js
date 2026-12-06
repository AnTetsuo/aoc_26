import fs from "node:fs";
import path from "path";

const inputPath = path.join(process.cwd(), "inputs/04.txt");
const testPath = path.join(process.cwd(), "tests/test.txt");

function read(filePath) {
  const data = fs.readFileSync(filePath, "utf8");
  return data.trim();
}

const data = read(inputPath);
const barcode = data.replaceAll("\n", "").split("");

function getInstructions(barcode) {
  const chars = barcode.filter((color) => color !== "?");

  if (chars.length === 0 || chars.length === 1) return 1;

  let instruction = new Set(chars);
  const maxCycles = barcode.length - instruction.size + 1;
  let counter = 0;
  let valid = false;

  while (counter < maxCycles && !valid) {
    valid = true;
    const checks = {};
    const cursor = instruction.size + counter;

    for (const [index, code] of barcode.entries()) {
      if (code === "?") continue;
      const position = index % cursor;
      if (checks[position] && checks[position] !== code) {
        valid = false;
        break;
      }
      checks[position] = code;
    }
    if (valid) return cursor;
    counter += 1;
  }
}

console.log(getInstructions(barcode));
