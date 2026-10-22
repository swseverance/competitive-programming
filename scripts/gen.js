const fs = require("fs");
const path = require("path");

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const NUM_TESTS = 50;

const inputLines = [NUM_TESTS];
const outputLines = [];

for (let i = 0; i < NUM_TESTS; ++i) {
  const arr = Array.from(
    {
      length: randInt(1, 2)
    },
    () => randInt(0, 1000000)
  );

  inputLines.push(arr.length);
  inputLines.push(arr.join(' '));

  let min = Math.min(...arr);
  let max = Math.max(...arr);
  let ans = max | min;
  for (let i = min; i <= max; ++i)
    ans = Math.max(ans, max | i);

  outputLines.push(ans);
}

fs.writeFileSync(
  path.join(path.join(__dirname, ".."), "data/input.txt"),
  inputLines.join("\n") + "\n"
);

fs.writeFileSync(
  path.join(path.join(__dirname, ".."), "data/output.txt"),
  outputLines.join("\n") + "\n"
);
