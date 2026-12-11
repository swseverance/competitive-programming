const fs = require("fs");
const path = require("path");

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const NUM_TESTS = 100;

const inputLines = [NUM_TESTS];
const outputLines = [];

const solve = (x, y) => {
  const maximum = x + y;
  let operations = 0;
  do {
    if ((x ^ y) === maximum)
      break;
    ++operations;
    --x;
    ++y;
  } while (x > 0);
  return `${maximum} ${operations}`;
};

for (let i = 0; i < NUM_TESTS; ++i) {
  const x = randInt(0, 1000);
  const y = randInt(0, 1000);
  inputLines.push(`${x} ${y}`);
  outputLines.push(solve(x, y));
}

fs.writeFileSync(
  path.join(path.join(__dirname, ".."), "data/input.txt"),
  inputLines.join("\n") + "\n"
);

fs.writeFileSync(
  path.join(path.join(__dirname, ".."), "data/output.txt"),
  outputLines.join("\n") + "\n"
);
