import path from "path";
import fs from "node:fs";

let squares = 0;

const inputPath = path.join(process.cwd(), "inputs/03.txt");
const testPath = path.join(process.cwd(), "tests/test.txt");

const data = read(testPath);
const lines = data.split("\n").map((line) => line.split(""));
const maxValue = lines.length;
lines.forEach((line, lineIndex) => {
  line.forEach((row, rowIndex) => {
    if (row === ".") return;

    checkSquares(lineIndex, rowIndex);
    checkDiagSquares(lineIndex, rowIndex);
  });
});

console.log(squares);

function read(filePath) {
  const data = fs.readFileSync(filePath, "utf8");
  return data.trim();
}

function checkSquares(row, col) {
  const rowLimit = maxValue - row;
  const colLimit = maxValue - col;
  const limit = rowLimit <= colLimit;

  const range = Array.from(
    {
      length: limit ? rowLimit : colLimit,
    },
    (_, i) => i + (limit ? row : col),
  );

  range.shift();

  if (range.length === 0) return;

  const coords = range.map((_, index) => {
    const offset = index + 1;
    return {
      topLeft: [row, col],
      topRight: [row, col + offset],
      bottomLeft: [row + offset, col],
      bottomRight: [row + offset, col + offset],
    };
  });

  coords.forEach((coord) => {
    const { topLeft, topRight, bottomLeft, bottomRight } = coord;

    const points = [
      lines[topLeft[0]][topLeft[1]],
      lines[topRight[0]][topRight[1]],
      lines[bottomLeft[0]][bottomLeft[1]],
      lines[bottomRight[0]][bottomRight[1]],
    ];

    if (points.every((p) => p === "#")) squares++;
  });
}

function checkDiagSquares(row, col) {}
