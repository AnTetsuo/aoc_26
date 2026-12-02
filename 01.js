import fs from "fs";
import path from "path";

async function readFile(filePath) {
  const readStream = fs.createReadStream(filePath, {
    highWaterMark: 20,
    encoding: "utf8",
  });

  const mapIds = {};

  try {
    for await (const chunk of readStream) {
      const ids = chunk.split("\n").filter(Boolean);
      ids.forEach((id) => {
        if (id in mapIds) {
          mapIds[id] += 1;
        } else {
          mapIds[id] = 0;
        }
      });
    }
    console.log(getTopAndBottom(mapIds));
  } catch (error) {
    console.error(`Error reading file: ${error.message}`);
  }
}

function getTopAndBottom(mapIds) {
  const desc = Object.keys(mapIds).sort((a, b) => mapIds[b] - mapIds[a]);
  const top = [desc[0], desc[1], desc[2]].reduce((a, b) => a * b);
  const bottom = [desc.at(-1), desc.at(-2), desc.at(-3)].reduce(
    (a, b) => a * b,
  );
  return [top, bottom];
}

const outputFilePath = path.join(process.cwd(), "inputs/01A.txt");
const testFilePath = path.join(process.cwd(), "tests/test.txt");

try {
  await readFile(outputFilePath);
} catch (error) {
  console.error(`Error: ${error.message}`);
}
