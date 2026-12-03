import path from "path";
import fs from "node:fs";

const waypoints = ["r", "o", "y", "g", "b", "v"];

const inputPath = path.join(process.cwd(), "inputs/02.txt");

const data = read(inputPath);

const colorDict = {};

data.split("").forEach((e) => {
  if (!colorDict[e]) colorDict[e] = 0;
  if (e in colorDict) colorDict[e] += 1;
});

const order = ["r", "v", "g", "y", "o"];

const rearranged = data
  .split("")
  .sort((a, b) => order.indexOf(a) - order.indexOf(b));

console.log(traverse(rearranged));

function read(filePath) {
  const data = fs.readFileSync(filePath, "utf8");
  return data.trim();
}

function traverse(rawSteps) {
  const steps = `${rawSteps}`;
  const setCoords = steps.split("").map((step, index) => {
    const getNext = steps.at(index + 1);
    if (!getNext) return;

    return [step, getNext];
  });

  return setCoords
    .filter(Boolean)
    .map(fromTo)
    .reduce((a, b) => a + b, 0);
}

function fromTo(steps) {
  const [from, to] = steps;
  const head = 0;
  const tail = 5;
  const init = waypoints.indexOf(from);
  const end = waypoints.indexOf(to);

  if (init === end) return 6;

  if (init < end) {
    return end - init;
  }

  if (init > end) {
    const tailDelta = tail - init;
    const headDelta = head - end;
    return tailDelta - headDelta + 1;
  }
}
